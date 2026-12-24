"""Import public community posts and active stories into the static Pages site."""
import concurrent.futures
import io
import json
import os
import re
import sys
import time
from pathlib import Path
from urllib.parse import urlparse

import requests
from PIL import Image, ImageOps

ROOT = Path(sys.argv[1] if len(sys.argv) > 1 else 'public')
FEED = ROOT / 'feed.json'
MEDIA = ROOT / 'vk'
MEDIA.mkdir(parents=True, exist_ok=True)
OWNER = -58975008
TOKEN = os.getenv('VK_TOKEN')
GROUP = 'https://vk.ru/ecozaschita'
HEADERS = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36', 'Accept-Language': 'ru-RU'}


def api(method, **data):
    response = requests.post('https://api.vk.com/method/' + method, timeout=25,
                             data=dict(data, access_token=TOKEN, v='5.199', owner_id=OWNER), allow_redirects=False)
    response.raise_for_status()
    obj = response.json()
    if 'error' in obj:
        raise ValueError(f"{method}: VK error {obj['error']['error_code']}")
    return obj['response']['items']


def public_page():
    response = requests.get(GROUP, headers=HEADERS, timeout=30)
    response.raise_for_status()
    page = response.content.decode(response.encoding if response.encoding and '1251' in response.encoding else 'utf-8', errors='replace')
    for match in re.finditer(r'\{"method":"(wall.get|stories.get)"', page):
        entry, _ = json.JSONDecoder().raw_decode(page[match.start():])
        yield match[1], entry.get('response', {}).get('items', [])


def image_url(photo):
    return max(photo.get('sizes', []), key=lambda s: s.get('width', 0), default={}).get('url')


def cache(task):
    name, url = task
    path = MEDIA / name
    if path.exists():
        return
    domain = urlparse(url).hostname or ''
    if not url.startswith('https://') or not domain.endswith(('.userapi.com', '.vk.com', '.vk.ru', '.vkuserphoto.ru')):
        return
    try:
        r = requests.get(url, timeout=24, allow_redirects=False)
        r.raise_for_status()
        with Image.open(io.BytesIO(r.content)) as img:
            img.thumbnail((1440, 1440))
            ImageOps.exif_transpose(img).convert('RGB').save(path.with_suffix('.tmp'), 'WEBP', quality=82)
        path.with_suffix('.tmp').replace(path)
    except (requests.RequestException, OSError):
        print('Image unavailable:', name)


def post(item):
    pid = int(item['id'])
    result = dict(id=pid, date=item['date'], text=item.get('text', ''), images=[], links=[], videos=[],
                  link=f'https://vk.ru/wall{OWNER}_{pid}')
    for part in [item, *item.get('copy_history', [])]:
        if part is not item:
            result['text'] += '\n\n' + part.get('text', '')
            result['links'].append(['Оригинал репоста', f"https://vk.ru/wall{part['owner_id']}_{part['id']}"])
        for attachment in part.get('attachments', []):
            kind = attachment['type']
            data = attachment.get(kind, {})
            if kind == 'photo' and image_url(data):
                name = f"{pid}-{int(data['id'])}.webp"
                tasks[name] = image_url(data)
                result['images'].append('vk/' + name)
            elif kind in ('video', 'clip', 'doc') and 'owner_id' in data:
                title = data.get('title') or 'Смотреть видео'
                url = f"https://vk.ru/{kind}{data['owner_id']}_{data['id']}"
                result['links'].append([title, url])
                if kind in ('video', 'clip'):
                    result['videos'].append([title, url])
            elif kind == 'link' and data.get('url', '').startswith('https://'):
                result['links'].append([data.get('title') or data['url'], data['url']])
            else:
                result['links'].append(['Открыть вложение в ВК', result['link']])
    return result


def excluded_post(item):
    return (
        (item.get('owner_id', OWNER) == OWNER and item['id'] == 6907)
        or re.search(r'компаунд', item.get('text', ''), re.IGNORECASE) is not None
        or any(excluded_post(part) for part in item.get('copy_history', []))
    )


def stories(items):
    for group in items:
        for story in group.get('stories', [group]):
            expires = story.get('expires_at') or story.get('date', 0) + 86400
            if story.get('owner_id') != OWNER or expires <= time.time() or story.get('is_deleted'):
                continue
            video = story.get('video', {}).get('files', {})
            yield dict(id=story['id'], expires=expires, image=image_url(story.get('photo', {})),
                       video=video.get('mp4_720') or video.get('mp4_480') or video.get('mp4_360'),
                       link=f"https://vk.ru/story{OWNER}_{story['id']}")


def videos(items):
    """Keep a small public catalog for the site's video section."""
    for item in items:
        owner = item.get('owner_id', OWNER)
        video_id = item.get('id')
        if video_id is None:
            continue
        yield dict(title=item.get('title') or 'Видео сообщества «Экологическая защита»',
                   url=f"https://vk.ru/video{owner}_{video_id}",
                   date=time.strftime('%Y-%m-%d', time.localtime(item.get('date', 0))),
                   description=item.get('description') or 'Открыть видео в ВК')


previous = json.loads(FEED.read_text('utf8')) if FEED.exists() else {'posts': [], 'stories': []}
page = {}
if TOKEN:
    try:
        page['wall.get'] = api('wall.get', count=50, filter='owner')
    except (ValueError, requests.RequestException):
        print('VK wall API unavailable; trying public posts')
if not page.get('wall.get'):
    page.update(public_page())
if TOKEN:
    try:
        page['stories.get'] = api('stories.get', extended=0)
    except (ValueError, requests.RequestException):
        print('Stories API unavailable; keeping unexpired stories')
    try:
        page['video.get'] = api('video.get', count=100)
    except (ValueError, requests.RequestException):
        print('VK video catalog unavailable; keeping the existing catalog')
tasks = {}
posts = {p['id']: p for p in previous['posts'] if not excluded_post(p)}
wall = [p for p in page.get('wall.get', []) if p.get('owner_id') == OWNER and p.get('from_id') == OWNER]
if not wall:
    raise SystemExit('No community posts received; snapshot unchanged')
fresh = []
for item in wall:
    if excluded_post(item):
        posts.pop(item['id'], None)
    else:
        fresh.append(post(item))
with concurrent.futures.ThreadPoolExecutor(5) as pool:
    list(pool.map(cache, tasks.items()))
for p in fresh:
    p['images'] = [path if (ROOT / path).exists() else tasks[Path(path).name] for path in p['images']]
    posts[p['id']] = p
active = list(stories(page['stories.get'])) if 'stories.get' in page else [s for s in previous['stories'] if s['expires'] > time.time()]
data = dict(posts=sorted(posts.values(), key=lambda p: p['date'], reverse=True), stories=active)
FEED.with_suffix('.tmp').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf8')
FEED.with_suffix('.tmp').replace(FEED)
if 'video.get' in page:
    catalog_path = ROOT / 'video-catalog.json'
    catalog_path.write_text(json.dumps(list(videos(page['video.get'])), ensure_ascii=False, indent=2), encoding='utf8')
print(len(fresh), 'posts;', len(tasks), 'photos;', len(active), 'active stories')
