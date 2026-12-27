/// <reference types="vite/client" />
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Dialog } from "radix-ui";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Heart,
  Search,
  X,
  Menu,
  ArrowDown,
  Phone,
  ShieldCheck,
  GraduationCap,
  Factory,
  HandHeart,
  FileText,
  MessageSquare,
  Landmark,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Input } from "./components/ui/input";
import logo from "./media/logo.png";
import pattern from "./media/pattern.png";
import { TireMap } from "./TireMap";
import { date, group, News, Videos, PostCard, useFeed, type Post } from "./feed";
import { readSiteData, type SiteData, type ProjectItem, type ActionItem } from "./siteData";
import "./styles.css";

const storedSite = readSiteData();
const iconMap = { school: GraduationCap, factory: Factory, heart: Heart, message: MessageSquare, landmark: Landmark, file: FileText };

type Action = ActionItem;
type Project = ProjectItem;
type Modal = string | Post | Action | Project;
const volunteer = storedSite.copy.volunteerLabel;
const search = storedSite.copy.searchLabel;
const report = "Сообщить о проблеме";
const message = storedSite.contacts.vkContactUrl;
const { nav, actions, projects, slides, partners, control, about } = storedSite;
const directions = storedSite.directions.map((item) => ({ ...item, icon: iconMap[item.icon as keyof typeof iconMap] || ShieldCheck }));
const audiences = storedSite.audiences.map((item) => ({ ...item, icon: iconMap[item.icon as keyof typeof iconMap] || MessageSquare }));
function ProjectConditions({ school = false, project }: { school?: boolean; project?: Project }) {
  const age = project?.age || (school
    ? "В опубликованных занятиях участвовали в том числе четвёртые классы. Программу для вашего возраста согласуйте с организаторами."
    : "Сообщите возраст и число участников. Возможность участия детей уточните у организаторов.");
  const duration = project?.duration || "Дату, продолжительность и условия участия согласуйте с организаторами.";
  const preparation = project?.preparation || (school
    ? "Укажите школу, класс, число детей, удобные даты и доступное оборудование. Помещение и материалы согласуйте с организаторами."
    : "Укажите населённый пункт и размер команды. Место встречи, инвентарь и требования к одежде согласуйте до мероприятия.");
  return (
    <div className="projectConditions">
      <h3>Как договориться об участии</h3>
      <dl>
        <div><dt>Возраст участников</dt><dd>{age}</dd></div>
        <div><dt>Продолжительность и условия</dt><dd>{duration}</dd></div>
        <div><dt>Что подготовить</dt><dd>{preparation}</dd></div>
      </dl>
      <a className="cta" href={message}>Написать организаторам в ВК <ArrowUpRight /></a>
    </div>
  );
}

function Contacts() {
  const contactData = storedSite.contacts;
  return (
    <div className="contactList">
      <a href={contactData.phoneHref}>
        <small>{contactData.chair}</small>{contactData.phone}{" "}
        <Phone size={18} />
      </a>
      <a href={contactData.vkContactUrl}>
        <small>Контакт во ВКонтакте</small>{contactData.vkContact} <ArrowUpRight />
      </a>
      <a href={contactData.groupUrl}>
        <small>Сообщество организации</small>{contactData.group} <ArrowUpRight />
      </a>
    </div>
  );
}

function Calendar({ events }: { events: SiteData["events"] }) {
  const [monthDate, setMonthDate] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1, 12);
  });
  const [selected, setSelected] = useState<string | null>(null);
  const month = `${monthDate.getFullYear()}-${String(monthDate.getMonth() + 1).padStart(2, "0")}`;
  const visible = events.filter((event) => event.date.startsWith(month)).sort((a, b) => a.date.localeCompare(b.date));
  const title = monthDate.toLocaleDateString("ru-RU", { month: "long", year: "numeric" });
  const selectedEvent = events.find((event) => event.id === selected);
  const shift = (step: number) => setMonthDate((current) => new Date(current.getFullYear(), current.getMonth() + step, 1, 12));
  return (
    <section className="calendarBlock block" id="calendar">
      <div className="wrap">
         <div className="sectionTitle"><div><p className="eyebrow">{storedSite.copy.calendarEyebrow}</p><h2>{storedSite.copy.calendarTitle}</h2></div><CalendarDays aria-hidden="true" /></div>
        <div className="calendarToolbar">
          <button type="button" aria-label="Предыдущий месяц" onClick={() => shift(-1)}><ChevronLeft /></button>
          <strong aria-live="polite">{title}</strong>
          <button type="button" aria-label="Следующий месяц" onClick={() => shift(1)}><ChevronRight /></button>
        </div>
        {visible.length ? <div className="eventList">{visible.map((event) => <button className="eventRow" key={event.id} type="button" onClick={() => setSelected(event.id)}><time dateTime={event.date}>{new Date(`${event.date}T12:00:00`).toLocaleDateString("ru-RU", { day: "numeric", month: "short" })}</time><span><strong>{event.title}</strong><small>{event.type} · {event.place}</small></span><em className={event.status}>{event.status === "report" ? "Отчёт" : "Запланировано"}</em><ArrowRight /></button>)}</div> : <div className="calendarEmpty"><CalendarDays /><p>На этот месяц мероприятий в опубликованном календаре нет. Следите за анонсами в сообществе ВК.</p><a className="more" href={group}>Открыть ВК <ArrowUpRight /></a></div>}
        <p className="calendarNote">{storedSite.copy.calendarNote}</p>
      </div>
      <Dialog.Root open={!!selectedEvent} onOpenChange={(open) => !open && setSelected(null)}>
        <Dialog.Portal><Dialog.Overlay className="shade" /><Dialog.Content className="panel eventPanel" aria-describedby={undefined}><Dialog.Close aria-label="Закрыть" className="close"><X /></Dialog.Close>{selectedEvent && <><Dialog.Title>{selectedEvent.title}</Dialog.Title><p>{selectedEvent.description}</p><dl className="projectMeta"><div><dt>Дата</dt><dd>{new Date(`${selectedEvent.date}T12:00:00`).toLocaleDateString("ru-RU", { dateStyle: "long" })}</dd></div><div><dt>Место</dt><dd>{selectedEvent.place}</dd></div><div><dt>Для кого</dt><dd>{selectedEvent.audience}</dd></div><div><dt>Формат</dt><dd>{selectedEvent.type}</dd></div></dl>{selectedEvent.source && <a className="more" href={selectedEvent.source} target="_blank" rel="noopener noreferrer">Открыть публикацию в ВК <ArrowUpRight /></a>}</>}</Dialog.Content></Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}

function App() {
  const feed = useFeed();
  const [videos, setVideos] = useState(storedSite.videos);
  useEffect(() => {
    fetch("./video-catalog.json", { cache: "no-cache" }).then((response) => response.ok ? response.json() : []).then((next) => {
      if (Array.isArray(next) && next.length) setVideos(next);
    }).catch(() => undefined);
  }, []);
  const [photo, title, accent, intro] = slides[0];
  const livePhotos = Array.from(new Set(feed.posts.flatMap((post) => post.images))).slice(0, slides.length);
  const aboutPhoto = livePhotos[0] || "vk/6901-457258735.webp";
  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState<Modal>("");
  const [query, setQuery] = useState("");
  const modalOpener = useRef<HTMLElement | null>(null);
  function show(value: Modal) {
    if (value && !modal && document.activeElement instanceof HTMLElement) modalOpener.current = document.activeElement;
    setMenu(false);
    setModal(value);
    setQuery("");
  }
  const links = Object.entries(nav).map(([id, name]) => (
    <a key={id} onClick={() => setMenu(false)} href={"#" + id}>
      {name}
    </a>
  ));
  const join = (
    <button className="cta" onClick={() => show(volunteer)}>
      <Heart />
      {volunteer}
    </button>
  );
  const normalize = (text: string) =>
    text.toLowerCase().replace(/[,!]/g, "").trim();
  const matches = actions.filter((item) =>
    normalize(
      [item.title, item.type, item.text, item.details].join(" "),
    ).includes(normalize(query)),
  );
  const list = feed.posts.filter((p) =>
    [p.text, date(p), projects.find((item) => item.id === p.id)?.title]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const projectForPost: Project | undefined =
    typeof modal !== "string" && !("details" in modal)
      ? projects.find((project) => project.id === modal.id)
      : undefined;
  return (
    <>
      <header id="top">
        <div className="wrap bar">
          <a className="skipLink" href="#main">К содержанию</a>
          <a className="brandLink" href="#top">
            <img className="logo" src={logo} alt="ТРОО Экологическая защита" />
          </a>
          <nav className={menu ? "opened" : ""}>
            {links}
            <button className="mobile" onClick={() => show(volunteer)}>
              {volunteer}
            </button>
          </nav>
          <div className="tools">
            <button aria-label={search} onClick={() => show(search)}>
              <Search />
            </button>
            {join}
            <button
              className="mobile"
              aria-label="Меню"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="main">
        <section aria-label="О нашей работе" className="hero">
          <img key={photo} className="backdrop" alt="" src={photo} />
          <div className="wrap heroBody">
            <div aria-live="polite">
              <h1>
                {title}
                <br />
                <span>{accent}</span>
              </h1>
              <p>{intro}</p>
              <div className="actions">
                <button className="cta" type="button" onClick={() => show(report)}>
                  <ShieldCheck />
                  {report}
                </button>
                <a href="#projects" className="more">
                  Проекты и акции <ArrowUpRight />
                </a>
              </div>
            </div>
            <div className="controls">
              <a href="#news" aria-label="К новостям">
                <ArrowDown />
              </a>
            </div>
          </div>
        </section>
        <section className="impact" aria-label="Экозащита в регионе">
          <div className="wrap">
             <div className="impactIntro">
               <h2>{storedSite.impact.title}</h2>
               <p>{storedSite.impact.intro}</p>
            </div>
             <div className="statGrid">
               {storedSite.impact.stats.map((stat) => stat.url ? <a className="stat" href={stat.url} key={`${stat.value}-${stat.label}`}><strong>{stat.value}</strong><span>{stat.label}</span><small>{stat.source}</small></a> : <div className="stat" key={`${stat.value}-${stat.label}`}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
             </div>
             <p className="metricsNote">{storedSite.impact.note}</p>
          </div>
        </section>
         <section className="block directions" id="directions">
           <div className="wrap">
             <div className="sectionTitle"><h2>{storedSite.copy.directionsTitle}</h2><span className="sectionNote">{storedSite.copy.directionsNote}</span></div>
            <div className="directionGrid">
              {directions.map(({ title, text, icon: Icon }) => <article className="direction" key={title}><Icon /><h3>{title}</h3><p>{text}</p></article>)}
            </div>
          </div>
        </section>
        <section className="block" id="projects">
          <div className="wrap">
             <div className="sectionTitle">
               <h2>{storedSite.copy.projectsTitle}</h2>
            </div>
            <div className="cards">
              {actions.map((item) => (
                <button
                  key={item.title}
                  className="story actionCard"
                  onClick={() => show(item)}
                >
                  <div className="picture">
                    <img loading="lazy" src={item.image} alt={`Фото акции «${item.title}»`} />
                    <span>{item.type}</span>
                  </div>
                  <div>
                    <h3>
                      {item.title}
                      <ArrowUpRight />
                    </h3>
                    <p>{item.text}</p>
                    <span className="actionLink">
                      Как участвовать <ArrowRight size={18} />
                    </span>
                  </div>
                </button>
              ))}
              {projects.map((item) => {
                const post = feed.posts.find((p) => p.id === item.id);
                return (
                  <button
                    className="story projectCard"
                    onClick={() => show(item)}
                    key={item.id}
                  >
                    <div className="picture">
                      <img loading="lazy" src={item.image} alt={`Фото проекта «${item.title}»`} />
                      <span>{item.type}</span>
                    </div>
                    <h3>
                      {item.title}
                      <ArrowUpRight />
                    </h3>
                    <p>{item.text}</p>
                    <small>{post ? `Публикация от ${date(post)}` : "Описание проекта"}</small>
                  </button>
                );
              })}
              <button id="control" className="story projectCard" type="button" onClick={() => show(control.title)}>
                <div className="picture">
                  <img loading="lazy" src={control.image} alt="" />
                  <span>Экологический контроль</span>
                </div>
                <h3>{control.title}<ArrowUpRight /></h3>
                <p>{control.intro}</p>
                <small>Описание проекта</small>
              </button>
            </div>
          </div>
         </section>
         <News feed={feed} onOpen={(post) => show(post)} copy={storedSite.copy} />
         <Calendar events={storedSite.events} />
          <Videos feed={feed} curated={videos} copy={storedSite.copy} />
        <section className="partners block" id="partners">
          <div className="wrap">
             <div className="sectionTitle"><h2>{storedSite.copy.partnersTitle}</h2><span className="sectionNote">{storedSite.copy.partnersNote}</span></div>
            <div className="partnerGrid">{partners.map((partner) => <article key={partner.name}>{partner.logo && <img className="partnerLogo" src={partner.logo} alt={`Логотип партнёра «${partner.name}»`} />}<h3>{partner.name}</h3><p>{partner.text}</p><a className="more" href={partner.url} target="_blank" rel="noopener noreferrer">{partner.source} <ArrowUpRight /></a></article>)}</div>
             <a className="more partnerInvite" href={message}>{storedSite.copy.partnerInvite} <ArrowUpRight /></a>
          </div>
        </section>
         <section id="about" className="about block">
           <div className="wrap">
              <div className="sectionTitle"><h2 id="about-title">{storedSite.copy.aboutTitle}</h2></div>
             <div className="aboutFeature">
               <figure className="aboutImage">
                 <img loading="lazy" alt="Фотография экологической акции организации" src={aboutPhoto} />
                 <figcaption>Экологические проекты в Тульской области</figcaption>
               </figure>
               <div className="aboutStory">
                 <p className="aboutLead">{about.paragraphs[0]}</p>
                 <p className="aboutBrand">{about.brandMeaning}</p>
               </div>
             </div>
             <div className="aboutWork" aria-label="Проекты и практическая работа">
               <article>
                 <h3>Экологическое просвещение</h3>
                 <p>На занятиях «Юного эколога» школьники изучают сортировку отходов и заботу о зимующих птицах. В Новомосковске семиклассники участвуют в игре «Час Земли».</p>
               </article>
               <article>
                 <h3>Сбор крышечек</h3>
                 <p>Школы, детские сады и семьи участвуют в акции «Крышка-крутышка». Средства от переработки направляются в ТРОО «Феникс».</p>
               </article>
               <article>
                 <h3>Пункты приёма шин</h3>
                 <p>Собрали адреса площадок для сдачи старых шин в 26 муниципалитетах Тульской области.</p>
               </article>
             </div>
             <div className="aboutCommunity">
               <div className="aboutTeam">
                 <h3>Команда</h3>
                 <div className="aboutPeople">
                   {about.team.map(({ name, role }) => <div key={name}><strong>{name}</strong><span>{role}</span></div>)}
                 </div>
               </div>
               <div className="aboutJoin">
                 <h3>{storedSite.copy.volunteerTitle}</h3>
                 <p>{storedSite.copy.volunteerText}</p>
                 {join}
               </div>
             </div>
           </div>
         </section>
        <section className="audience block" id="audience">
          <div className="wrap">
             <div className="sectionTitle"><h2>{storedSite.copy.audienceTitle}</h2></div>
            <div className="audienceGrid">
                {audiences.map(({ title, text, icon: Icon, action }) => <article className="audienceCard" key={title}><Icon /><h3>{title}</h3><p>{text}</p>{action === report ? <button className="more" type="button" onClick={() => show(report)}>{action} <ArrowRight /></button> : <a className="more" href={message}>{action} {storedSite.copy.audienceVkSuffix} <ArrowUpRight /></a>}</article>)}
            </div>
          </div>
        </section>
         <TireMap copy={storedSite.copy} />
      </main>
      <footer id="contacts">
        <div className="wrap">
           <h2>{storedSite.copy.contactsTitle}</h2>
          <Contacts />
          <div className="bar">
            <a href="#top">
              <img alt="Экологическая защита" className="logo" src={logo} />
            </a>
            <div className="footerLinks">{links}</div>
            <a className="more" href={message}>
               {storedSite.copy.footerQuestion} <ArrowUpRight />
            </a>
          </div>
          <div className="brandPattern" aria-hidden="true"><img src={pattern} alt="" /></div>
        </div>
      </footer>
      <Dialog.Root
        open={!!modal}
        onOpenChange={(open) => {
          if (!open) show("");
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="shade" />
          <Dialog.Content className="panel" aria-describedby={undefined} onCloseAutoFocus={(event) => {
            if (modalOpener.current?.isConnected) {
              event.preventDefault();
              modalOpener.current.focus();
            }
          }}>
            <Dialog.Close aria-label="Закрыть" className="close">
              <X />
            </Dialog.Close>
            <Dialog.Title>
              {typeof modal === "string"
                ? modal
                : "title" in modal
                  ? modal.title
                  : "Публикация"}
            </Dialog.Title>
            {typeof modal !== "string" && "details" in modal ? (
              <>
                <img src={modal.image} alt="" />
                <p>{modal.text}</p>
                <dl className="projectMeta"><div><dt>Для кого</dt><dd>{modal.audience}</dd></div><div><dt>Формат</dt><dd>{modal.format}</dd></div></dl>
                <h3>Как участвовать</h3>
                <p>{modal.details}</p>
                <ProjectConditions school={modal.title === "Экологические занятия"} />
              </>
            ) : typeof modal !== "string" && "source" in modal ? (
              <>
                <img src={modal.image} alt={`Проект «${modal.title}»`} />
                <p>{modal.text}</p>
                <dl className="projectMeta"><div><dt>Для кого</dt><dd>{modal.audience}</dd></div><div><dt>Формат</dt><dd>{modal.format}</dd></div></dl>
                <p className="projectInvite">{modal.invitation}</p>
                <ProjectConditions project={modal} />
                <a className="more" href={modal.source} target="_blank" rel="noopener noreferrer">Публикация проекта в ВК <ArrowUpRight /></a>
              </>
            ) : typeof modal !== "string" ? (
              <>
                {projectForPost && <dl className="projectMeta"><div><dt>Для кого</dt><dd>{projectForPost.audience}</dd></div><div><dt>Формат</dt><dd>{projectForPost.format}</dd></div></dl>}
                {projectForPost && <p className="projectInvite">{projectForPost.invitation}</p>}
                {projectForPost && <ProjectConditions project={projectForPost} />}
                <PostCard post={modal} full />
              </>
            ) : modal === report || modal === control.title ? (
              <>
                {modal === control.title && <img src={control.image} alt="" />}
                <p>{control.intro}</p>
                <p>{control.instructions}</p>
                <a className="cta" href={message}>{storedSite.copy.controlAction} <ArrowUpRight /></a>
              </>
            ) : modal === volunteer ? (
              <>
                <p>
                   {storedSite.copy.volunteerModalText}
                </p>
                <Contacts />
              </>
            ) : (
              <>
                <Input
                  placeholder="Например, крышечки"
                  aria-label="Запрос"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {matches.map((item) => (
                  <button
                    className="result"
                    key={item.title}
                    onClick={() => show(item)}
                  >
                    <span>
                      {item.title}
                      <small>{item.type}</small>
                    </span>
                    <ArrowRight />
                  </button>
                ))}
                {list.map((i) => (
                  <button className="result" onClick={() => show(i)} key={i.id}>
                    <span>
                      {i.text
                        .split("\n")[0]
                        .replace(/\[[^|]+\|([^\]]+)\]/g, "$1")
                        .slice(0, 105)}
                      <small>{date(i)}</small>
                    </span>
                    <ArrowRight />
                  </button>
                ))}
                {!list.length && !matches.length && (
                  <p>Ничего не найдено. Попробуйте изменить запрос.</p>
                )}
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
