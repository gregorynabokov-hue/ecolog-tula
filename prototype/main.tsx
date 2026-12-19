/// <reference types="vite/client" />
import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Dialog } from "radix-ui";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Newspaper,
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
  Users,
} from "lucide-react";
import { Input } from "./components/ui/input";
import logo from "./media/logo.png";
import forest from "./media/0.webp";
import sprout from "./media/2.webp";
import shore from "./media/1.webp";
import park from "./media/3.webp";
import planting from "./media/6.webp";
import { date, group, News, Videos, PostCard, useFeed, type Post } from "./feed";
import "./styles.css";

const nav = {
  about: "О нас",
  projects: "Проекты и акции",
  news: "Новости",
  contacts: "Контакты",
};
const actions = [
  {
    title: "Поколение Эко",
    type: "Экопросвещение",
    image: sprout,
    text: "Как сделать заботу о природе привычкой? Начните с небольшого дела вместе с друзьями, семьёй или одноклассниками.",
    details:
      "Выберите задачу для своей команды: наладить сбор крышечек в школе, помочь птицам зимой или привести в порядок любимое место для прогулок. Расскажите нам о своей идее и о том, какая помощь вам нужна.",
  },
  {
    title: "Вода России",
    type: "Береговые субботники",
    image: shore,
    text: "На субботниках всероссийской акции очищаем берега рек, озёр и прудов от мусора, пока он не попал в воду.",
    details:
      "Особое внимание уделяем местам отдыха у воды. Перед выходом уточните точку сбора и границы участка. Выберите закрытую обувь с нескользящей подошвой и возьмите рабочие перчатки.",
  },
  {
    title: "Субботники",
    type: "Уборка территорий",
    image: park,
    text: "Вместе с жителями убираем мусор в парках, скверах и вдоль прогулочных троп.",
    details:
      "Хотите предложить место для уборки? Пришлите фотографию участка и точку на карте. Если собираетесь прийти командой, сообщите число участников и уточните, какой инвентарь взять с собой.",
  },
  {
    title: "Новомосковск, дыши!",
    type: "Озеленение",
    image: planting,
    text: "Помогаем озеленять Новомосковск: высаживаем деревья и кустарники, ухаживаем за молодыми растениями.",
    details:
      "Для посадок важно подобрать виды, которым подходят местные почвы и климат. Помочь можно и после посадки: узнайте, где саженцам нужен полив и как присоединиться к уходу за ними.",
  },
];
type Action = (typeof actions)[number];
type Modal = string | Post | Action;
const projects = [
  {
    id: 6910,
    title: "Юный эколог",
    type: "Образование",
    text: "На занятиях в школах Тульской области дети исследуют путь отходов от контейнера до переработки и учатся заботиться о природе.",
  },
  {
    id: 6904,
    title: "Крышка-крутышка",
    type: "Сбор вторсырья",
    text: "Собираем пластиковые крышечки. Средства от переработки направляем в ТРОО «Феникс», которая помогает семьям с детьми с инвалидностью.",
  },
  {
    id: 6911,
    title: "Час Земли",
    type: "Интеллектуальная игра",
    text: "Семиклассники из школ Новомосковска решают экологические задачи в командах. Во втором туре ребята прошли шесть игровых раундов.",
  },
];
const directions = [
  {
    title: "Общественный экоконтроль",
    text: "Следим за соблюдением природоохранного законодательства и обращаем внимание на экологические вопросы региона.",
    icon: ShieldCheck,
  },
  {
    title: "Экологическое просвещение",
    text: "Проводим занятия и игры для школьников, чтобы экологичные привычки появлялись через практику.",
    icon: GraduationCap,
  },
  {
    title: "Диалог с предприятиями",
    text: "Взаимодействуем с промышленными предприятиями и ищем решения, которые помогают защищать окружающую среду.",
    icon: Factory,
  },
  {
    title: "Акции вместе с жителями",
    text: "Объединяем жителей, волонтёров и команды организаций на субботниках и природоохранных мероприятиях.",
    icon: HandHeart,
  },
];
const slides = [
  [
    forest,
    "Защищаем природу",
    "Тульской области",
    "С 2013 года проводим природоохранные акции, занимаемся экологическим просвещением и общественным контролем.",
  ],
  [
    "vk/6912-457258794.webp",
    "Юный эколог",
    "в Новомосковске",
    "Вместе с учениками школы № 17 развесили кормушки и учимся помогать птицам зимой.",
  ],
  [
    "vk/6907-457258770.webp",
    "Общественный",
    "экоконтроль",
    "Следим за соблюдением природоохранного законодательства на промышленных предприятиях региона.",
  ],
];
const volunteer = "Стать волонтёром";
const search = "Поиск по сайту";
const message = "https://vk.ru/nabokova_em";
function Contacts() {
  return (
    <div className="contactList">
      <a href="tel:+79105532422">
        <small>Председатель · Вадим Баранов</small>+7 (910) 553-24-22{" "}
        <Phone size={18} />
      </a>
      <a href={message}>
        <small>Контакт во ВКонтакте</small>Екатерина Набокова <ArrowUpRight />
      </a>
      <a href={group}>
        <small>Сообщество организации</small>vk.ru/ecozaschita <ArrowUpRight />
      </a>
    </div>
  );
}

function App() {
  const feed = useFeed();
  const [slide, setSlide] = useState(0);
  const [photo, title, accent, intro] = slides[slide];
  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState<Modal>("");
  const [query, setQuery] = useState("");
  function show(value: Modal) {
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
  return (
    <>
      <header id="top">
        <div className="wrap bar">
          <a href="#top">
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
      <main>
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
                <a className="cta" href="#news">
                  <Newspaper />
                  Последние новости
                </a>
                <a href="#projects" className="more">
                  Проекты и акции <ArrowUpRight />
                </a>
              </div>
            </div>
            <div className="controls">
              <button
                aria-label="Предыдущий слайд"
                onClick={() => setSlide((slide + 2) % 3)}
              >
                <ArrowLeft />
              </button>
              <button
                aria-label="Следующий слайд"
                onClick={() => setSlide((slide + 1) % 3)}
              >
                <ArrowRight />
              </button>
              <b>0{slide + 1}</b>
              <div className="track">
                <div style={{ width: `${((slide + 1) * 100) / 3}%` }} />
              </div>
              03
              <a href="#news" aria-label="К новостям">
                <ArrowDown />
              </a>
            </div>
          </div>
        </section>
        <section className="impact" aria-label="Экозащита в регионе">
          <div className="wrap">
            <div className="impactIntro">
              <p className="eyebrow">Экологическая защита · Тульская область</p>
              <h2>Работа, которую видно в регионе</h2>
              <p>С 2013 года объединяем экологический контроль, просвещение и конкретные действия вместе с жителями Тульской области.</p>
            </div>
            <div className="statGrid">
              <div className="stat"><strong>2013</strong><span>год создания организации</span></div>
              <div className="stat"><strong>4</strong><span>направления участия на сайте</span></div>
              <div className="stat"><strong>3</strong><span>проекта в текущей подборке</span></div>
              <div className="stat"><strong>Тула</strong><span>работаем в Тульской области</span></div>
            </div>
          </div>
        </section>
        <section className="block directions" id="directions">
          <div className="wrap">
            <div className="sectionTitle"><h2>Основные направления</h2><span className="sectionNote">Вместе с жителями и организациями</span></div>
            <div className="directionGrid">
              {directions.map(({ title, text, icon: Icon }) => <article className="direction" key={title}><Icon /><h3>{title}</h3><p>{text}</p></article>)}
            </div>
          </div>
        </section>
        <section className="block" id="projects">
          <div className="wrap">
            <div className="sectionTitle">
              <h2>Проекты и акции</h2>
            </div>
            <div className="cards">
              {actions.map((item) => (
                <button
                  key={item.title}
                  className="story actionCard"
                  onClick={() => show(item)}
                >
                  <div className="picture">
                    <img loading="lazy" src={item.image} alt="" />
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
                  post && (
                    <button
                      className="story"
                      onClick={() => show(post)}
                      key={item.id}
                    >
                      <div className="picture">
                        <img loading="lazy" src={post.images[0]} alt="" />
                        <span>{item.type}</span>
                      </div>
                      <h3>
                        {item.title}
                        <ArrowUpRight />
                      </h3>
                      <p>{item.text}</p>
                      <small>Публикация от {date(post)}</small>
                    </button>
                  )
                );
              })}
            </div>
          </div>
        </section>
        <section className="controlBand" id="control">
          <div className="wrap controlGrid">
            <div><p className="eyebrow">От проблемы к решению</p><h2>Общественный экологический контроль</h2></div>
            <div><p>Помогаем жителям обратить внимание на экологические вопросы, разбираемся в ситуации и поддерживаем открытый диалог с ответственными организациями.</p><a className="cta" href={message}>Сообщить о проблеме <ArrowUpRight /></a></div>
          </div>
        </section>
        <section className="partners block" id="partners">
          <div className="wrap">
            <div className="sectionTitle"><h2>Наши партнёры</h2><span className="sectionNote">Открыты к сотрудничеству</span></div>
            <div className="partnerPanel"><Users /><div><h3>Экологические решения начинаются с диалога</h3><p>Организации, предприятия, школы и инициативные жители могут присоединиться к нашим проектам или предложить совместную идею.</p></div><a className="more" href={message}>Предложить сотрудничество <ArrowUpRight /></a></div>
          </div>
        </section>
        <News feed={feed} />
        <Videos feed={feed} />
        <section id="about" className="wrap split">
          <img
            loading="lazy"
            alt="Занятие проекта Юный эколог"
            src="vk/6901-457258735.webp"
          />
          <div>
            <h2>Об организации</h2>
            <p>
              «Экологическая защита» — Тульская региональная общественная
              организация. С 2013 года мы защищаем право жителей на
              благоприятную окружающую среду, следим за работой промышленных
              предприятий и проводим экологические занятия и акции.
            </p>
            <div className="aboutFacts"><span>История с 2013 года</span><span>Команда и волонтёры</span><span>Открытый диалог</span></div>
            <h3>Как стать волонтёром?</h3>
            <p>
              Свяжитесь с нами и расскажите, где вы живёте и в каких акциях
              хотели бы участвовать.
            </p>
            {join}
          </div>
        </section>
      </main>
      <footer id="contacts">
        <div className="wrap">
          <h2>Контакты</h2>
          <Contacts />
          <div className="bar">
            <a href="#top">
              <img alt="Экологическая защита" className="logo" src={logo} />
            </a>
            <div className="footerLinks">{links}</div>
            <a className="more" href={message}>
              Задать вопрос <ArrowUpRight />
            </a>
          </div>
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
          <Dialog.Content className="panel" aria-describedby={undefined}>
            <Dialog.Close aria-label="Закрыть" className="close">
              <X />
            </Dialog.Close>
            <Dialog.Title>
              {typeof modal === "string"
                ? modal
                : "details" in modal
                  ? modal.title
                  : "Публикация"}
            </Dialog.Title>
            {typeof modal !== "string" && "details" in modal ? (
              <>
                <img src={modal.image} alt="" />
                <p>{modal.text}</p>
                <h3>Как участвовать</h3>
                <p>{modal.details}</p>
                <a className="cta" href={message}>
                  Написать в ВК <ArrowUpRight />
                </a>
              </>
            ) : typeof modal !== "string" ? (
              <PostCard post={modal} full />
            ) : modal === volunteer ? (
              <>
                <p>
                  Напишите Екатерине Набоковой во ВКонтакте или позвоните
                  председателю организации, чтобы узнать о ближайших акциях.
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
