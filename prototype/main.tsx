/// <reference types="vite/client" />
import { useState } from "react";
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
  Users,
  MapPinned,
  FileText,
  MessageSquare,
  Landmark,
  CalendarDays,
} from "lucide-react";
import { Input } from "./components/ui/input";
import logo from "./media/logo.png";
import pattern from "./media/pattern.png";
import polyplastLogo from "./media/partners/polyplast.jpg";
import plasticLogo from "./media/partners/plastic.jpg";
import fenixLogo from "./media/partners/fenix.jpg";
import mskntLogo from "./media/partners/msknt.jpg";
import sprout from "./media/2.webp";
import shore from "./media/1.webp";
import park from "./media/3.webp";
import planting from "./media/6.webp";
import { date, group, News, Videos, PostCard, useFeed, type Post } from "./feed";
import "./styles.css";

const nav = {
  about: "О нас",
  directions: "Направления",
  projects: "Проекты и акции",
  news: "Новости и события",
  partners: "Партнёры",
  contacts: "Контакты",
};
const actions = [
  {
    title: "Экологические занятия",
    type: "Экопросвещение",
    image: sprout,
    text: "Как сделать заботу о природе привычкой? Начните с небольшого дела вместе с друзьями, семьёй или одноклассниками.",
    details:
      "Выберите задачу для своей команды: наладить сбор крышечек в школе, помочь птицам зимой или привести в порядок любимое место для прогулок. Расскажите нам о своей идее и о том, какая помощь вам нужна.",
    audience: "Школы, семьи и инициативные команды",
    format: "Занятия и экологические инициативы",
  },
  {
    title: "Вода России",
    type: "Береговые субботники",
    image: shore,
    text: "На субботниках всероссийской акции очищаем берега рек, озёр и прудов от мусора, пока он не попал в воду.",
    details:
      "Особое внимание уделяем местам отдыха у воды. Перед выходом уточните точку сбора и границы участка. Выберите закрытую обувь с нескользящей подошвой и возьмите рабочие перчатки.",
    audience: "Жители, волонтёры и команды организаций",
    format: "Природоохранная акция",
  },
  {
    title: "Субботники",
    type: "Уборка территорий",
    image: park,
    text: "Вместе с жителями убираем мусор в парках, скверах и вдоль прогулочных троп.",
    details:
      "Хотите предложить место для уборки? Пришлите фотографию участка и точку на карте. Если собираетесь прийти командой, сообщите число участников и уточните, какой инвентарь взять с собой.",
    audience: "Жители региона и волонтёры",
    format: "Уборка общественных территорий",
  },
  {
    title: "Новомосковск, дыши!",
    type: "Озеленение",
    image: planting,
    text: "Помогаем озеленять Новомосковск: высаживаем деревья и кустарники, ухаживаем за молодыми растениями.",
    details:
      "Для посадок важно подобрать виды, которым подходят местные почвы и климат. Помочь можно и после посадки: узнайте, где саженцам нужен полив и как присоединиться к уходу за ними.",
    audience: "Жители Новомосковска и команды партнёров",
    format: "Озеленение и последующий уход",
  },
];
type Action = (typeof actions)[number];
type Project = (typeof projects)[number];
type Modal = string | Post | Action | Project;
const projects = [
  {
    id: 6910,
    title: "Юный эколог",
    type: "Образование",
    text: "На занятиях в школах Тульской области дети исследуют путь отходов от контейнера до переработки и учатся заботиться о природе.",
    image: "vk/6910-457258774.webp",
    source: "https://vk.ru/wall-58975008_6910",
    audience: "Школьники и образовательные учреждения",
    format: "Экологическое занятие в школе",
    age: "Школьники. В одной из опубликованных встреч участвовали два 4-х класса; возраст группы согласуется со школой.",
    duration: "Общая продолжительность не указана в публикациях; согласуется с принимающей школой.",
    preparation: "Укажите школу, класс, число детей, удобные даты и доступное помещение. Материалы и технику согласуйте заранее.",
    invitation: "Напишите нам, чтобы обсудить проведение занятия в вашей школе.",
  },
  {
    id: 6904,
    title: "Крышка-крутышка",
    type: "Сбор вторсырья",
    text: "Собираем пластиковые крышечки. Средства от переработки направляем в ТРОО «Феникс», которая помогает семьям с детьми с инвалидностью.",
    image: "vk/6904-457258755.webp",
    source: "https://vk.ru/wall-58975008_6904",
    audience: "Школы, жители и организации",
    format: "Сбор пластиковых крышечек",
    age: "Участие доступно жителям, школам и организациям; формат команды и участие детей согласуйте с организаторами.",
    duration: "Сроки сбора и вывоза зависят от наполнения точек и согласуются отдельно.",
    preparation: "Подготовьте пластиковые крышечки, укажите адрес точки и контакт ответственного за сбор.",
    invitation: "Предложите точку сбора или присоедините свою команду к проекту.",
  },
  {
    id: 6911,
    title: "Час Земли",
    type: "Интеллектуальная игра",
    text: "Семиклассники из школ Новомосковска решают экологические задачи в командах. Во втором туре ребята прошли шесть игровых раундов.",
    image: "vk/6911-457258784.webp",
    source: "https://vk.ru/wall-58975008_6911",
    audience: "Учащиеся 7-х классов и школы",
    format: "Командная интеллектуальная игра",
    age: "Учащиеся 7-х классов — возраст участников опубликованного второго тура.",
    duration: "Второй тур состоял из шести игровых раундов; общая продолжительность не указана.",
    preparation: "Сформируйте школьную команду, уточните состав и правила следующего тура у организаторов.",
    invitation: "Свяжитесь с организацией, чтобы узнать о следующем туре.",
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
  {
    title: "Обращения жителей",
    text: "Принимаем сообщения об экологических проблемах. Для первого обращения подготовьте описание, место и фотографии.",
    icon: MessageSquare,
  },
  {
    title: "Экспертная и общественная работа",
    text: "Председатель организации возглавляет комиссию по экологии Общественной палаты Тульской области и поднимает вопросы охраны природы в диалоге с властью.",
    icon: Landmark,
  },
];
const slides = [
  [
    "vk/6907-457258770.webp",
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
    "Поднимаем вопросы экологического надзора и взаимодействуем с предприятиями и органами власти.",
  ],
];
const volunteer = "Стать волонтёром";
const search = "Поиск по сайту";
const message = "https://vk.ru/nabokova_em";
const audiences = [
  ["Жителю региона", "Сообщить об экологической проблеме и узнать о ближайших акциях.", MessageSquare, "Сообщить о проблеме"],
  ["Волонтёру", "Выбрать формат участия и присоединиться к природоохранной работе.", Heart, "Стать волонтёром"],
  ["Школе", "Пригласить специалистов для занятия или экологического проекта.", GraduationCap, "Пригласить на занятие"],
  ["Предприятию", "Предложить сотрудничество и поддержать экологическую инициативу.", Factory, "Предложить сотрудничество"],
  ["СМИ", "Запросить комментарий, сведения о проектах и материалы для публикации.", FileText, "Запросить комментарий"],
  ["Органам власти", "Ознакомиться с результатами общественного контроля и обсудить экологические вопросы региона.", Landmark, "Обсудить взаимодействие"],
] as const;
const partners = [
  { name: "Аквапанель", text: "Поддержка образовательного проекта «Юный эколог»: в школе № 17 Новомосковска прошёл урок с установкой кормушек.", source: "Публикация проекта", url: "https://vk.ru/wall-58975008_6912" },
  { name: "Полипласт", logo: polyplastLogo, text: "Поддержка интеллектуальной экологической игры «Час Земли». Во втором туре участвовали 11 школьных команд.", source: "Страница партнёра", url: "https://vk.ru/club49057965" },
  { name: "АО «Пластик»", logo: plasticLogo, text: "Поддержка экологического детектива «Дело о пропавших отходах» в лицее города Узловой в рамках проекта «Юный эколог».", source: "Страница партнёра", url: "https://vk.ru/club212692272" },
  { name: "ТРОО «Феникс»", logo: fenixLogo, text: "Средства от переработки крышечек направляются на помощь семьям, воспитывающим детей с инвалидностью.", source: "Страница партнёра", url: "https://vk.ru/club86556830" },
  { name: "Тульский филиал ООО «МСК-НТ»", logo: mskntLogo, text: "Предоставил транспорт для вывоза около 900 кг крышечек в рамках акции «Крышка-крутышка».", source: "Страница партнёра", url: "https://vk.ru/club218216440" },
];
const places = [
  { name: "Новомосковск", box: "38.1326,53.9752,38.4938,54.1168", records: [
    { title: "Юный эколог · школа № 17", text: "Урок о зимующих птицах и установка кормушек на территории школы.", post: 6912 },
    { title: "Час Земли · Лицей", text: "Второй тур экологической игры для семиклассников, 11 команд.", post: 6911 },
    { title: "Крышка-крутышка", text: "Вывоз около 900 кг собранных пластиковых крышечек.", post: 6904 },
  ] },
  { name: "Узловая", box: "38.0423,53.9302,38.2062,54.0236", records: [
    { title: "Юный эколог · городской лицей", text: "Экологический детектив «Дело о пропавших отходах» и награждение участников конкурса рисунков.", post: 6910 },
  ] },
  { name: "Новогуровский", box: "37.3076,54.4419,37.3594,54.5027", records: [
    { title: "Юный эколог · Новогуровская школа", text: "Занятие об отходах и переработке для двух четвёртых классов.", post: 6901 },
  ] },
];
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

function ActivityMap() {
  const [selected, setSelected] = useState(0);
  const place = places[selected];
  return (
    <section className="mapBlock block" id="map">
      <div className="wrap">
        <div className="sectionTitle"><h2>География нашей работы</h2><MapPinned aria-hidden="true" /></div>
        <p className="mapIntro">Выберите населённый пункт и посмотрите мероприятия из опубликованных отчётов. Карта показывает населённый пункт целиком.</p>
        <div className="mapGrid">
          <div>
            <label htmlFor="place">Населённый пункт</label>
            <select id="place" value={selected} onChange={(event) => setSelected(Number(event.target.value))}>
              {places.map((item, index) => <option value={index} key={item.name}>{item.name}</option>)}
            </select>
            <div className="mapRecords" aria-live="polite">
              {place.records.map((record) => <article key={record.post}><h3>{record.title}</h3><p>{record.text}</p><a className="more" href={`https://vk.ru/wall-58975008_${record.post}`}>Читать отчёт <ArrowUpRight /></a></article>)}
            </div>
            <a className="more" href="https://vk.ru/wall-58975008_6848">Пункты приёма шин в 26 муниципалитетах <ArrowUpRight /></a>
            <p className="mapNote">Адреса и условия приёма уточняйте перед поездкой. Анонсы ближайших мероприятий публикуем в сообществе ВК.</p>
          </div>
          <iframe title={`Карта · ${place.name}`} loading="lazy" src={`https://www.openstreetmap.org/export/embed.html?bbox=${place.box}&layer=mapnik`} />
        </div>
      </div>
    </section>
  );
}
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
                <a className="cta" href="#control">
                  <ShieldCheck />
                  Сообщить о проблеме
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
              <h2>Организация в цифрах</h2>
              <p>Работаем с 2013 года. Результаты отдельных проектов — из опубликованных отчётов организации.</p>
            </div>
            <div className="statGrid">
              <div className="stat"><strong>2013</strong><span>год начала работы</span></div>
              <a className="stat" href="https://vk.ru/wall-58975008_6904"><strong>≈900 кг</strong><span>крышечек за один вывоз акции «Крышка-крутышка»</span><small>Отчёт об акции ↗</small></a>
              <a className="stat" href="https://vk.ru/wall-58975008_6911"><strong>11</strong><span>школьных команд во втором туре игры «Час Земли»</span><small>Отчёт об игре ↗</small></a>
              <a className="stat" href="https://vk.ru/wall-58975008_6901"><strong>2 класса</strong><span>на одном из занятий «Юного эколога» в Новогуровском</span><small>Отчёт о занятии ↗</small></a>
            </div>
            <p className="metricsNote">Сводную статистику за все годы работы можно запросить у организации.</p>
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
            </div>
          </div>
        </section>
        <section className="controlBand" id="control">
          <div className="wrap controlGrid">
            <div><h2>Общественный экологический контроль</h2><p>Обращения жителей, вопросы промышленной экологии и взаимодействие с надзорными органами.</p></div>
            <div><p>Для обращения укажите место, дату, описание проблемы и приложите фотографии. Напишите контактному лицу организации во ВКонтакте.</p><a className="cta" href={message}>Сообщить о проблеме в ВК <ArrowUpRight /></a></div>
            <article className="controlResult"><h3>Перевод «Компаунда» под федеральный экологический надзор</h3><p>По сообщению организации, 7 декабря 2026 года предприятие внесено в федеральный реестр с I категорией негативного воздействия. Председатель Вадим Баранов неоднократно поднимал этот вопрос перед представителями власти и надзорных органов.</p><a className="more" href="https://vk.ru/wall-58975008_6907">Читать о результате <ArrowUpRight /></a></article>
          </div>
        </section>
        <News feed={feed} onOpen={(post) => show(post)} />
        <Videos feed={feed} />
        <section className="partners block" id="partners">
          <div className="wrap">
            <div className="sectionTitle"><h2>Наши партнёры</h2><span className="sectionNote">Открыты к сотрудничеству</span></div>
            <div className="partnerGrid">{partners.map((partner) => <article key={partner.name}>{partner.logo ? <img className="partnerLogo" src={partner.logo} alt={`Логотип партнёра «${partner.name}»`} /> : <div className="partnerMark" aria-hidden="true">{partner.name}</div>}<h3>{partner.name}</h3><p>{partner.text}</p><a className="more" href={partner.url} target="_blank" rel="noopener noreferrer">{partner.source} <ArrowUpRight /></a></article>)}</div>
            <a className="more partnerInvite" href={message}>Предложить сотрудничество в ВК <ArrowUpRight /></a>
          </div>
        </section>
        <section id="about" className="about block">
          <div className="wrap">
            <div className="sectionTitle"><h2 id="about-title">Об организации</h2></div>
            <div className="split">
          <img
            loading="lazy"
            alt="Занятие проекта Юный эколог"
            src="vk/6901-457258735.webp"
          />
          <div>
            <p>
              «Экологическая защита» — Тульская региональная общественная
              организация. С 2013 года мы защищаем право жителей на
              благоприятную окружающую среду, следим за работой промышленных
              предприятий и проводим экологические занятия и акции.
            </p>
            <p className="brandMeaning">В основе нашего знака — Тульский кремль, щит и лист. Они объединяют родной регион, защиту природы и связь человека с окружающей средой и промышленностью.</p>
            <div className="aboutDetails"><div><Users /><strong>Вадим Баранов</strong><span>Председатель организации, председатель комиссии по экологии и охране окружающей среды Общественной палаты Тульской области.</span></div><div><GraduationCap /><strong>Диляра Адрианова</strong><span>Руководитель образовательных проектов. Проводит занятия «Юного эколога».</span></div><div><CalendarDays /><strong>Общественная работа</strong><span>В декабре 2026 года Вадим Баранов вошёл в обновлённый состав регионального штаба Народного фронта.</span></div></div>
            <p className="teamSources"><a href="https://vk.ru/wall-58975008_6901">Об образовательных проектах ↗</a> · <a href="https://vk.ru/wall-58975008_6906">Об общественной работе ↗</a></p>
            <details className="officialDetails"><summary>Документы, отчёты и реквизиты</summary><p>Для получения устава, отчётов, реквизитов, сведений о наградах и благодарностях свяжитесь с организацией.</p><a className="more" href={message}>Запросить материалы в ВК <ArrowUpRight /></a></details>
            <h3>Как стать волонтёром?</h3>
            <p>
              Свяжитесь с нами и расскажите, где вы живёте и в каких акциях
              хотели бы участвовать.
            </p>
            {join}
            </div>
            </div>
          </div>
        </section>
        <section className="audience block" id="audience">
          <div className="wrap">
            <div className="sectionTitle"><h2>Как обратиться в организацию</h2></div>
            <div className="audienceGrid">
              {audiences.map(([title, text, Icon, action]) => <article className="audienceCard" key={title}><Icon /><h3>{title}</h3><p>{text}</p><a className="more" href={message}>{action} в ВК <ArrowUpRight /></a></article>)}
            </div>
          </div>
        </section>
        <ActivityMap />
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
          <Dialog.Content className="panel" aria-describedby={undefined}>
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
