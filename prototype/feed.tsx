import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Images,
  X,
} from "lucide-react";
import { Dialog } from "radix-ui";
import initial from "../public/feed.json?raw";
import logo from "./media/logo.png";
import avatar from "./media/avatar.png";
import type { SiteCopy } from "./siteData";

export const group = "https://vk.ru/ecozaschita";
export type Post = {
  id: number;
  date: number;
  text: string;
  images: string[];
  links: [string, string][];
  videos?: [string, string][];
  link: string;
};
type Story = {
  id: number;
  expires: number;
  image?: string;
  video?: string;
  link: string;
};
export type Snapshot = { posts: Post[]; stories: Story[] };
export const date = (p: Post) =>
  new Date(p.date * 1000).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Moscow",
  });
export function useFeed() {
  const [data, setData] = useState<Snapshot>(() => {
    try {
      const raw = localStorage.getItem("ecolog-tula-feed");
      if (raw) return JSON.parse(raw) as Snapshot;
    } catch {
      /* Use the bundled snapshot when local data is invalid. */
    }
    return JSON.parse(initial);
  });
  useEffect(() => {
    if (location.protocol === "file:") return;
    const refresh = async () => {
      try {
        const response = await fetch("./feed.json", { cache: "no-cache" });
        if (!response.ok) return;
        const next: Snapshot = await response.json();
        if (next.posts?.length && Array.isArray(next.stories) && !localStorage.getItem("ecolog-tula-feed")) setData(next);
      } catch {
        /* The initial snapshot also works if Pages is unavailable. */
      }
    };
    refresh();
    const interval = setInterval(refresh, 300000);
    return () => clearInterval(interval);
  }, []);
  return data;
}

function RichText({ text }: { text: string }) {
  return (
    <>
      {text
        .split(
          /(\[(?:club|id|public)\d+\|[^\]]+\]|https?:\/\/[^\s<>]+|#[\p{L}\d_]+)/gu,
        )
        .map((part, i) => {
          const mention = part.match(/^\[(\w+)\|(.+)\]$/);
          const url = mention
            ? `https://vk.ru/${mention[1]}`
            : part.startsWith("#")
              ? `${group}?q=${encodeURIComponent(part)}`
              : part.startsWith("http")
                ? part
                : "";
          return url ? (
            <a key={i} href={url} target="_blank" rel="noopener noreferrer">
              {mention?.[2] || part}
            </a>
          ) : (
            part
          );
        })}
    </>
  );
}
export function Original({ url }: { url: string }) {
  return (
    <a
      className="more original"
      href={url}
      rel="noopener noreferrer"
      target="_blank"
    >
      Открыть в ВК <ArrowUpRight />
    </a>
  );
}

export function PostCard({
  post,
  full = false,
}: {
  post: Post;
  full?: boolean;
}) {
  const [open, setOpen] = useState(full);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const count = post.images.length;
  const shift = (step: number) => setIndex((n) => (n + step + count) % count);
  function album(large: boolean) {
    return (
      <div
        className={large ? "album large" : "album"}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") shift(-1);
          if (e.key === "ArrowRight") shift(1);
        }}
      >
        <button
          className="photo"
          aria-label={large ? "Вернуться к записи" : "Увеличить фотографию"}
          onClick={() => setZoom(!large)}
        >
          <img
            loading="lazy"
            src={post.images[index]}
            alt={`Фото ${index + 1} из ${count}`}
          />
        </button>
        {count > 1 && (
          <>
            <span className="count" aria-live="polite">
              <Images size={15} />
              {index + 1} / {count}
            </span>
            <button
              className="previous"
              onClick={() => shift(-1)}
              aria-label="Предыдущее фото"
            >
              <ArrowLeft />
            </button>
            <button
              className="next"
              onClick={() => shift(1)}
              aria-label="Следующее фото"
            >
              <ArrowRight />
            </button>
          </>
        )}
      </div>
    );
  }
  return (
    <article className="post">
      <div className="author">
        <span>
          <img className="avatarMark" src={avatar} alt="" />
        </span>
        <div>
          Экологическая защита<small>{date(post)}</small>
        </div>
      </div>
      {count > 0 && album(false)}
      <div className="bodyText">
        <div className={open ? "" : "short"}>
          <RichText text={post.text} />
        </div>
        {!full && post.text.length > 120 && (
          <button onClick={() => setOpen(!open)} aria-expanded={open}>
            {open ? "Свернуть" : "Читать полностью"}
          </button>
        )}
        {post.links.map(([label, url], i) => (
          <a key={i} href={url} target="_blank" rel="noopener noreferrer">
            {label} ↗
          </a>
        ))}
      </div>
      <Original url={post.link} />
      <Dialog.Root open={zoom} onOpenChange={setZoom}>
        <Dialog.Portal>
          <Dialog.Overlay className="shade dark" />
          <Dialog.Content aria-describedby={undefined} className="lightbox">
            <Dialog.Title className="sr-only">Фото публикации</Dialog.Title>
            {zoom && album(true)}
            <Dialog.Close className="close" aria-label="Закрыть фото">
              <X />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </article>
  );
}

function postTitle(post: Post) {
  const firstLine = post.text.split(/\r?\n/).find((line) => line.trim()) || "Публикация организации";
  return firstLine
    .replace(/\[(?:club|id|public)\d+\|([^\]]+)\]/g, "$1")
    .replace(/^\s*[\p{Extended_Pictographic}\uFE0F\s]+/u, "")
    .trim();
}

function postSummary(post: Post) {
  const lines = post.text.split(/\r?\n/).filter((line) => line.trim());
  const summary = (lines.slice(1).join(" ") || lines[0] || "").replace(
    /\[(?:club|id|public)\d+\|([^\]]+)\]/g,
    "$1",
  );
  return summary.replace(/\s+/g, " ").trim().slice(0, 170);
}

function NewsCard({ post, onOpen }: { post: Post; onOpen: (post: Post) => void }) {
  const title = postTitle(post);
  return (
    <article className="newsCard">
      <button className="newsCardButton" type="button" onClick={() => onOpen(post)} aria-label={`Подробнее: ${title}`}>
        {post.images[0] ? <img src={post.images[0]} alt={`Фото к публикации «${title}»`} loading="lazy" /> : <img src={avatar} alt="" loading="lazy" />}
        <span className="newsCardBody">
          <small>{date(post)}</small>
          <strong>{title}</strong>
          <span>{postSummary(post)}</span>
          <em>Подробнее <ArrowUpRight /></em>
        </span>
      </button>
    </article>
  );
}

export function News({ feed, onOpen, copy }: { feed: Snapshot; onOpen: (post: Post) => void; copy: SiteCopy }) {
  const [limit, setLimit] = useState(3);
  const [month, setMonth] = useState("");
  const key = (p: Post) =>
    new Date((p.date + 10800) * 1000).toISOString().slice(0, 7);
  const months = Array.from(new Set(feed.posts.map(key)));
  const posts = feed.posts.filter((p) => !month || key(p) === month);
  const stories = feed.stories.filter((s) => s.expires * 1000 > Date.now());
  return (
    <section className="block" id="news">
      <div className="wrap">
        <div className="sectionTitle">
            <h2>{copy.newsTitle}</h2>
          <div className="filters">
            <select
              aria-label="Месяц публикации"
              value={month}
              onChange={(e) => {
                setMonth(e.target.value);
                setLimit(3);
              }}
            >
                <option value="">{copy.newsAllMonths}</option>
              {months.map((m) => (
                <option key={m} value={m}>
                  {new Date(m + "-01T12:00").toLocaleDateString("ru-RU", {
                    month: "long",
                    year: "numeric",
                  })}
                </option>
              ))}
            </select>
            <a className="more" href={group}>
              {copy.newsCommunity} <ArrowUpRight />
            </a>
          </div>
        </div>
        {stories.length > 0 && (
          <div className="storyStrip">
            {stories.map((s, i) => (
              <Dialog.Root key={s.id}>
                <Dialog.Trigger>История {i + 1}</Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Overlay className="shade" />
                  <Dialog.Content
                    aria-describedby={undefined}
                    className="panel storyView"
                  >
                    <Dialog.Title>История {i + 1}</Dialog.Title>
                    <Dialog.Close className="close" aria-label="Закрыть">
                      <X />
                    </Dialog.Close>
                    {s.video ? (
                      <video controls playsInline src={s.video} />
                    ) : s.image ? (
                      <img src={s.image} alt="История ВКонтакте" />
                    ) : (
                      <p>Посмотреть историю можно в сообществе.</p>
                    )}
                    <Original url={s.link} />
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
            ))}
          </div>
        )}
        <div className="newsCards">
          {posts.slice(0, limit).map((p) => <NewsCard post={p} onOpen={onOpen} key={p.id} />)}
        </div>
        {posts.length > limit && (
          <button className="cta load" onClick={() => setLimit((n) => n + 3)}>
            {copy.newsMore} <ChevronDown />
          </button>
        )}
      </div>
    </section>
  );
}

export function Videos({ feed, curated = [], copy }: { feed: Snapshot; curated?: { title: string; url: string; date?: string; description?: string }[]; copy: SiteCopy }) {
  const videos = [...curated.map((video) => ({ ...video, source: video.url })), ...feed.posts.flatMap((post) =>
    (post.videos || []).map(([title, url]) => ({
      title,
      url,
      date: date(post),
      description: "Открыть публикацию",
      source: post.link,
    })),
  )];
  return (
    <section className="block videos" id="videos">
      <div className="wrap">
        <div className="sectionTitle"><h2>{copy.videosTitle}</h2><a className="more" href={group}>{copy.videosAll} <ArrowUpRight /></a></div>
        {videos.length ? (
          <div className="videoList">
            {videos.map((video, index) => (
                <article className="videoItem" key={`${video.url}-${index}`}>
                <a className="videoMain" href={video.url} target="_blank" rel="noopener noreferrer">
                  <span className="playMark">▶</span>
                  <span><strong>{video.title}</strong><small>{video.date} · ВКонтакте</small></span>
                  <ArrowUpRight />
                </a>
                  <a className="videoSource" href={video.source} target="_blank" rel="noopener noreferrer">{video.description || "Открыть публикацию"}</a>
              </article>
            ))}
          </div>
        ) : <div className="emptyVideos"><p>{copy.videosEmpty}</p><a className="more" href={group}>{copy.videosOpenCommunity} <ArrowUpRight /></a></div>}
      </div>
    </section>
  );
}
