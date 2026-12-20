import sprout from "./media/2.webp";
import shore from "./media/1.webp";
import park from "./media/3.webp";
import planting from "./media/6.webp";
import polyplastLogo from "./media/partners/polyplast.jpg";
import plasticLogo from "./media/partners/plastic.jpg";
import fenixLogo from "./media/partners/fenix.jpg";
import mskntLogo from "./media/partners/msknt.jpg";
import videoCatalogRaw from "./video-catalog.json?raw";

export type ActionItem = {
  title: string;
  type: string;
  image: string;
  text: string;
  details: string;
  audience: string;
  format: string;
};

export type ProjectItem = {
  id: number;
  title: string;
  type: string;
  text: string;
  image: string;
  source: string;
  audience: string;
  format: string;
  age: string;
  duration: string;
  preparation: string;
  invitation: string;
};

export type DirectionItem = { title: string; text: string; icon: string };
export type PartnerItem = { name: string; logo?: string; text: string; source: string; url: string };
export type AudienceItem = { title: string; text: string; icon: string; action: string };
export type PlaceRecord = { title: string; text: string; post: number };
export type PlaceItem = { name: string; box: string; records: PlaceRecord[] };
export type EventItem = {
  id: string;
  date: string;
  title: string;
  type: string;
  place: string;
  audience: string;
  description: string;
  source?: string;
  status: "scheduled" | "report";
};
export type VideoItem = { title: string; url: string; date?: string; description?: string };
export type SiteCopy = {
  volunteerLabel: string;
  volunteerModalText: string;
  searchLabel: string;
  directionsTitle: string;
  directionsNote: string;
  projectsTitle: string;
  calendarEyebrow: string;
  calendarTitle: string;
  calendarNote: string;
  controlAction: string;
  newsTitle: string;
  newsAllMonths: string;
  newsCommunity: string;
  newsMore: string;
  videosTitle: string;
  videosAll: string;
  videosEmpty: string;
  videosOpenCommunity: string;
  partnersTitle: string;
  partnersNote: string;
  partnerInvite: string;
  aboutTitle: string;
  volunteerTitle: string;
  volunteerText: string;
  documentsSummary: string;
  documentsText: string;
  documentsLink: string;
  audienceTitle: string;
  audienceVkSuffix: string;
  mapTitle: string;
  mapIntro: string;
  tireCollectionLink: string;
  mapNote: string;
  contactsTitle: string;
  footerQuestion: string;
};

export type SiteData = {
  nav: Record<string, string>;
  slides: [string, string, string, string][];
  actions: ActionItem[];
  projects: ProjectItem[];
  directions: DirectionItem[];
  partners: PartnerItem[];
  audiences: AudienceItem[];
  places: PlaceItem[];
  events: EventItem[];
  videos: VideoItem[];
  copy: SiteCopy;
  impact: { title: string; intro: string; note: string; stats: { value: string; label: string; source: string; url: string }[] };
  control: { title: string; intro: string; instructions: string; resultTitle: string; resultText: string; resultUrl: string };
  about: { text: string; brandMeaning: string; chair: string; chairText: string; education: string; educationText: string; publicWork: string; publicWorkText: string };
  contacts: { phone: string; phoneHref: string; chair: string; vkContact: string; vkContactUrl: string; group: string; groupUrl: string };
};

export const initialSiteData: SiteData = {
  nav: { about: "О нас", directions: "Направления", projects: "Проекты и акции", calendar: "Календарь", news: "Новости и события", partners: "Партнёры", contacts: "Контакты" },
  slides: [
    ["vk/6907-457258770.webp", "Защищаем природу", "Тульской области", "С 2013 года проводим природоохранные акции, занимаемся экологическим просвещением и общественным контролем."],
    ["vk/6912-457258794.webp", "Юный эколог", "в Новомосковске", "Вместе с учениками школы № 17 развесили кормушки и учимся помогать птицам зимой."],
    ["vk/6907-457258770.webp", "Общественный", "экоконтроль", "Поднимаем вопросы экологического надзора и взаимодействуем с предприятиями и органами власти."],
  ],
  actions: [
    { title: "Экологические занятия", type: "Экопросвещение", image: sprout, text: "Как сделать заботу о природе привычкой? Начните с небольшого дела вместе с друзьями, семьёй или одноклассниками.", details: "Выберите задачу для своей команды: наладить сбор крышечек в школе, помочь птицам зимой или привести в порядок любимое место для прогулок. Расскажите нам о своей идее и о том, какая помощь вам нужна.", audience: "Школы, семьи и инициативные команды", format: "Занятия и экологические инициативы" },
    { title: "Вода России", type: "Береговые субботники", image: shore, text: "На субботниках всероссийской акции очищаем берега рек, озёр и прудов от мусора, пока он не попал в воду.", details: "Особое внимание уделяем местам отдыха у воды. Перед выходом уточните точку сбора и границы участка. Выберите закрытую обувь с нескользящей подошвой и возьмите рабочие перчатки.", audience: "Жители, волонтёры и команды организаций", format: "Природоохранная акция" },
    { title: "Субботники", type: "Уборка территорий", image: park, text: "Вместе с жителями убираем мусор в парках, скверах и вдоль прогулочных троп.", details: "Хотите предложить место для уборки? Пришлите фотографию участка и точку на карте. Если собираетесь прийти командой, сообщите число участников и уточните, какой инвентарь взять с собой.", audience: "Жители региона и волонтёры", format: "Уборка общественных территорий" },
    { title: "Новомосковск, дыши!", type: "Озеленение", image: planting, text: "Помогаем озеленять Новомосковск: высаживаем деревья и кустарники, ухаживаем за молодыми растениями.", details: "Для посадок важно подобрать виды, которым подходят местные почвы и климат. Помочь можно и после посадки: узнайте, где саженцам нужен полив и как присоединиться к уходу за ними.", audience: "Жители Новомосковска и команды партнёров", format: "Озеленение и последующий уход" },
  ],
  projects: [
    { id: 6910, title: "Юный эколог", type: "Образование", text: "На занятиях в школах Тульской области дети исследуют путь отходов от контейнера до переработки и учатся заботиться о природе.", image: "vk/6910-457258774.webp", source: "https://vk.ru/wall-58975008_6910", audience: "Школьники и образовательные учреждения", format: "Экологическое занятие в школе", age: "Школьники. В одной из опубликованных встреч участвовали два 4-х класса; возраст группы согласуется со школой.", duration: "Общая продолжительность не указана в публикациях; согласуется с принимающей школой.", preparation: "Укажите школу, класс, число детей, удобные даты и доступное помещение. Материалы и технику согласуйте заранее.", invitation: "Напишите нам, чтобы обсудить проведение занятия в вашей школе." },
    { id: 6904, title: "Крышка-крутышка", type: "Сбор вторсырья", text: "Собираем пластиковые крышечки. Средства от переработки направляем в ТРОО «Феникс», которая помогает семьям с детьми с инвалидностью.", image: "vk/6904-457258755.webp", source: "https://vk.ru/wall-58975008_6904", audience: "Школы, жители и организации", format: "Сбор пластиковых крышечек", age: "Участие доступно жителям, школам и организациям; формат команды и участие детей согласуйте с организаторами.", duration: "Сроки сбора и вывоза зависят от наполнения точек и согласуются отдельно.", preparation: "Подготовьте пластиковые крышечки, укажите адрес точки и контакт ответственного за сбор.", invitation: "Предложите точку сбора или присоедините свою команду к проекту." },
    { id: 6911, title: "Час Земли", type: "Интеллектуальная игра", text: "Семиклассники из школ Новомосковска решают экологические задачи в командах. Во втором туре ребята прошли шесть игровых раундов.", image: "vk/6911-457258784.webp", source: "https://vk.ru/wall-58975008_6911", audience: "Учащиеся 7-х классов и школы", format: "Командная интеллектуальная игра", age: "Учащиеся 7-х классов — возраст участников опубликованного второго тура.", duration: "Второй тур состоял из шести игровых раундов; общая продолжительность не указана.", preparation: "Сформируйте школьную команду, уточните состав и правила следующего тура у организаторов.", invitation: "Свяжитесь с организацией, чтобы узнать о следующем туре." },
  ],
  directions: [
    { title: "Общественный экоконтроль", text: "Следим за соблюдением природоохранного законодательства и обращаем внимание на экологические вопросы региона.", icon: "shield" },
    { title: "Экологическое просвещение", text: "Проводим занятия и игры для школьников, чтобы экологичные привычки появлялись через практику.", icon: "school" },
    { title: "Диалог с предприятиями", text: "Взаимодействуем с промышленными предприятиями и ищем решения, которые помогают защищать окружающую среду.", icon: "factory" },
    { title: "Акции вместе с жителями", text: "Объединяем жителей, волонтёров и команды организаций на субботниках и природоохранных мероприятиях.", icon: "heart" },
    { title: "Обращения жителей", text: "Принимаем сообщения об экологических проблемах. Для первого обращения подготовьте описание, место и фотографии.", icon: "message" },
    { title: "Экспертная и общественная работа", text: "Председатель организации возглавляет комиссию по экологии Общественной палаты Тульской области и поднимает вопросы охраны природы в диалоге с властью.", icon: "landmark" },
  ],
  partners: [
    { name: "Аквапанель", text: "Поддержка образовательного проекта «Юный эколог»: в школе № 17 Новомосковска прошёл урок с установкой кормушек.", source: "Публикация проекта", url: "https://vk.ru/wall-58975008_6912" },
    { name: "Полипласт", logo: polyplastLogo, text: "Поддержка интеллектуальной экологической игры «Час Земли». Во втором туре участвовали 11 школьных команд.", source: "Страница партнёра", url: "https://vk.ru/club49057965" },
    { name: "АО «Пластик»", logo: plasticLogo, text: "Поддержка экологического детектива «Дело о пропавших отходах» в лицее города Узловой в рамках проекта «Юный эколог».", source: "Страница партнёра", url: "https://vk.ru/club212692272" },
    { name: "ТРОО «Феникс»", logo: fenixLogo, text: "Средства от переработки крышечек направляются на помощь семьям, воспитывающим детей с инвалидностью.", source: "Страница партнёра", url: "https://vk.ru/club86556830" },
    { name: "Тульский филиал ООО «МСК-НТ»", logo: mskntLogo, text: "Предоставил транспорт для вывоза около 900 кг крышечек в рамках акции «Крышка-крутышка».", source: "Страница партнёра", url: "https://vk.ru/club218216440" },
  ],
  audiences: [
    { title: "Жителю региона", text: "Сообщить об экологической проблеме и узнать о ближайших акциях.", icon: "message", action: "Сообщить о проблеме" },
    { title: "Волонтёру", text: "Выбрать формат участия и присоединиться к природоохранной работе.", icon: "heart", action: "Стать волонтёром" },
    { title: "Школе", text: "Пригласить специалистов для занятия или экологического проекта.", icon: "school", action: "Пригласить на занятие" },
    { title: "Предприятию", text: "Предложить сотрудничество и поддержать экологическую инициативу.", icon: "factory", action: "Предложить сотрудничество" },
    { title: "СМИ", text: "Запросить комментарий, сведения о проектах и материалы для публикации.", icon: "file", action: "Запросить комментарий" },
    { title: "Органам власти", text: "Ознакомиться с результатами общественного контроля и обсудить экологические вопросы региона.", icon: "landmark", action: "Обсудить взаимодействие" },
  ],
  places: [
    { name: "Новомосковск", box: "38.1326,53.9752,38.4938,54.1168", records: [{ title: "Юный эколог · школа № 17", text: "Урок о зимующих птицах и установка кормушек на территории школы.", post: 6912 }, { title: "Час Земли · Лицей", text: "Второй тур экологической игры для семиклассников, 11 команд.", post: 6911 }, { title: "Крышка-крутышка", text: "Вывоз около 900 кг собранных пластиковых крышечек.", post: 6904 }] },
    { name: "Узловая", box: "38.0423,53.9302,38.2062,54.0236", records: [{ title: "Юный эколог · городской лицей", text: "Экологический детектив «Дело о пропавших отходах» и награждение участников конкурса рисунков.", post: 6910 }] },
    { name: "Новогуровский", box: "37.3076,54.4419,37.3594,54.5027", records: [{ title: "Юный эколог · Новогуровская школа", text: "Занятие об отходах и переработке для двух четвёртых классов.", post: 6901 }] },
  ],
  events: [
    { id: "bird-patrol-6913", date: "2026-12-19", title: "Птичий патруль", type: "Юный эколог", place: "МБОУ «Центр образования №4»", audience: "Школьники", description: "Установка кормушки для зимующих птиц и наблюдение за ними.", source: "https://vk.ru/wall-58975008_6913", status: "report" },
    { id: "feeders-6912", date: "2026-12-17", title: "Кормушки для зимующих птиц", type: "Юный эколог", place: "Школа №17, Новомосковск", audience: "Школьники", description: "Ученики развесили кормушки, наполнили их кормом и договорились следить за запасами.", source: "https://vk.ru/wall-58975008_6912", status: "report" },
    { id: "earth-hour-6911", date: "2026-12-17", title: "Час Земли: второй тур", type: "Интеллектуальная игра", place: "Лицей, Новомосковск", audience: "Учащиеся 7-х классов", description: "Второй тур экологической игры. Участвовали 11 школьных команд, было шесть игровых раундов.", source: "https://vk.ru/wall-58975008_6911", status: "report" },
    { id: "detective-6910", date: "2026-12-11", title: "Дело о пропавших отходах", type: "Юный эколог", place: "Лицей, Узловая", audience: "Школьники", description: "Экологический детектив о пути отходов и награждение участников конкурса рисунков.", source: "https://vk.ru/wall-58975008_6910", status: "report" },
    { id: "detective-6901", date: "2026-12-04", title: "ЭКО-детектив: куда исчезают отходы?", type: "Юный эколог", place: "Новогуровская СОШ, Алексинский район", audience: "Два 4-х класса", description: "Занятие о сортировке, переработке и обращении с отходами.", source: "https://vk.ru/wall-58975008_6901", status: "report" },
  ],
  videos: JSON.parse(videoCatalogRaw),
  copy: {
    volunteerLabel: "Стать волонтёром",
    volunteerModalText: "Напишите Екатерине Набоковой во ВКонтакте или позвоните председателю организации, чтобы узнать о ближайших акциях.",
    searchLabel: "Поиск по сайту",
    directionsTitle: "Основные направления",
    directionsNote: "Вместе с жителями и организациями",
    projectsTitle: "Проекты и акции",
    calendarEyebrow: "Афиша и отчёты",
    calendarTitle: "Календарь мероприятий",
    calendarNote: "В календаре собраны даты опубликованных отчётов и записи, добавленные редактором через админ-панель.",
    controlAction: "Сообщить о проблеме в ВК",
    newsTitle: "Новости и события",
    newsAllMonths: "Все месяцы",
    newsCommunity: "Сообщество",
    newsMore: "Ещё публикации",
    videosTitle: "Видео",
    videosAll: "Все видео в ВК",
    videosEmpty: "В доступном снимке публикаций видео или клипы не найдены.",
    videosOpenCommunity: "Открыть сообщество в ВК",
    partnersTitle: "Наши партнёры",
    partnersNote: "Открыты к сотрудничеству",
    partnerInvite: "Предложить сотрудничество в ВК",
    aboutTitle: "Об организации",
    volunteerTitle: "Как стать волонтёром?",
    volunteerText: "Свяжитесь с нами и расскажите, где вы живёте и в каких акциях хотели бы участвовать.",
    documentsSummary: "Документы, отчёты и реквизиты",
    documentsText: "Для получения устава, отчётов, реквизитов, сведений о наградах и благодарностях свяжитесь с организацией.",
    documentsLink: "Запросить материалы в ВК",
    audienceTitle: "Как обратиться в организацию",
    audienceVkSuffix: "в ВК",
    mapTitle: "География нашей работы",
    mapIntro: "Выберите населённый пункт и посмотрите мероприятия из опубликованных отчётов. Карта показывает населённый пункт целиком.",
    tireCollectionLink: "Пункты приёма шин в 26 муниципалитетах",
    mapNote: "Адреса и условия приёма уточняйте перед поездкой. Анонсы ближайших мероприятий публикуем в сообществе ВК.",
    contactsTitle: "Контакты",
    footerQuestion: "Задать вопрос",
  },
  impact: { title: "Организация в цифрах", intro: "Работаем с 2013 года. Результаты отдельных проектов — из опубликованных отчётов организации.", note: "Сводную статистику за все годы работы можно запросить у организации.", stats: [
    { value: "2013", label: "год начала работы", source: "", url: "" },
    { value: "≈900 кг", label: "крышечек за один вывоз акции «Крышка-крутышка»", source: "Отчёт об акции ↗", url: "https://vk.ru/wall-58975008_6904" },
    { value: "11", label: "школьных команд во втором туре игры «Час Земли»", source: "Отчёт об игре ↗", url: "https://vk.ru/wall-58975008_6911" },
    { value: "2 класса", label: "на одном из занятий «Юного эколога» в Новогуровском", source: "Отчёт о занятии ↗", url: "https://vk.ru/wall-58975008_6901" },
  ] },
  control: { title: "Общественный экологический контроль", intro: "Обращения жителей, вопросы промышленной экологии и взаимодействие с надзорными органами.", instructions: "Для обращения укажите место, дату, описание проблемы и приложите фотографии. Напишите контактному лицу организации во ВКонтакте.", resultTitle: "Перевод «Компаунда» под федеральный экологический надзор", resultText: "По сообщению организации, 7 декабря 2026 года предприятие внесено в федеральный реестр с I категорией негативного воздействия. Председатель Вадим Баранов неоднократно поднимал этот вопрос перед представителями власти и надзорных органов.", resultUrl: "https://vk.ru/wall-58975008_6907" },
  about: { text: "«Экологическая защита» — Тульская региональная общественная организация. С 2013 года мы защищаем право жителей на благоприятную окружающую среду, следим за работой промышленных предприятий и проводим экологические занятия и акции.", brandMeaning: "В основе нашего знака — Тульский кремль, щит и лист. Они объединяют родной регион, защиту природы и связь человека с окружающей средой и промышленностью.", chair: "Вадим Баранов", chairText: "Председатель организации, председатель комиссии по экологии и охране окружающей среды Общественной палаты Тульской области.", education: "Диляра Адрианова", educationText: "Руководитель образовательных проектов. Проводит занятия «Юного эколога».", publicWork: "Общественная работа", publicWorkText: "В декабре 2026 года Вадим Баранов вошёл в обновлённый состав регионального штаба Народного фронта." },
  contacts: { phone: "+7 (910) 553-24-22", phoneHref: "tel:+79105532422", chair: "Председатель · Вадим Баранов", vkContact: "Екатерина Набокова", vkContactUrl: "https://vk.ru/nabokova_em", group: "vk.ru/ecozaschita", groupUrl: "https://vk.ru/ecozaschita" },
};

export function readSiteData(): SiteData {
  try {
    const raw = localStorage.getItem("ecolog-tula-site-data");
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SiteData>;
      return {
        ...initialSiteData,
        ...parsed,
        nav: { ...initialSiteData.nav, ...parsed.nav },
        impact: { ...initialSiteData.impact, ...parsed.impact, stats: parsed.impact?.stats || initialSiteData.impact.stats },
        control: { ...initialSiteData.control, ...parsed.control },
        about: { ...initialSiteData.about, ...parsed.about },
        contacts: { ...initialSiteData.contacts, ...parsed.contacts },
        copy: { ...initialSiteData.copy, ...parsed.copy },
      };
    }
  } catch {
    // Invalid local data falls back to the published defaults.
  }
  return initialSiteData;
}
