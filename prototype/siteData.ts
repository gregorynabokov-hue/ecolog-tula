import sprout from "./media/2.webp";
import shore from "./media/1.webp";
import park from "./media/3.webp";
import planting from "./media/6.webp";
import forestBanner from "./media/0.webp";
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
  events: EventItem[];
  videos: VideoItem[];
  copy: SiteCopy;
  impact: { title: string; intro: string; note: string; stats: { value: string; label: string; source: string; url: string }[] };
  control: { title: string; intro: string; instructions: string; image: string };
  about: { paragraphs: string[]; brandMeaning: string; team: { name: string; role: string }[] };
  contacts: { phone: string; phoneHref: string; chair: string; vkContact: string; vkContactUrl: string; group: string; groupUrl: string };
};

export const initialSiteData: SiteData = {
  nav: { about: "О нас", directions: "Направления", projects: "Проекты и акции", news: "Новости и события", calendar: "Календарь", partners: "Партнёры", contacts: "Контакты" },
  slides: [
    [forestBanner, "Защищаем природу", "Тульской области", "С 2013 года проводим природоохранные акции, занимаемся экологическим просвещением и общественным контролем."],
    ["vk/6912-457258794.webp", "Юный эколог", "в Новомосковске", "Вместе с учениками школы № 17 развесили кормушки и учимся помогать птицам зимой."],
    ["vk/6902-457258743.webp", "Общественный", "экоконтроль", "Поднимаем вопросы экологического надзора и взаимодействуем с предприятиями и органами власти."],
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
    { title: "Экологическое просвещение", text: "Проводим занятия и игры для школьников, чтобы экологичные привычки появлялись через практику.", icon: "school" },
    { title: "Диалог с предприятиями", text: "Взаимодействуем с промышленными предприятиями и ищем решения, которые помогают защищать окружающую среду.", icon: "factory" },
    { title: "Акции вместе с жителями", text: "Объединяем жителей, волонтёров и команды организаций на субботниках и природоохранных мероприятиях.", icon: "heart" },
    { title: "Обращения жителей", text: "Принимаем сообщения об экологических проблемах. Для первого обращения подготовьте описание, место и фотографии.", icon: "message" },
  ],
  partners: [
    { name: "Аквапанель", text: "Партнёр проекта «Юный эколог». На одном из занятий ученики школы № 17 Новомосковска развесили кормушки и взяли на себя заботу о зимующих птицах.", source: "Публикация проекта", url: "https://vk.ru/wall-58975008_6912" },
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
    volunteerModalText: "Напишите Вадиму Баранову во ВКонтакте или позвоните ему, чтобы узнать о ближайших акциях.",
    searchLabel: "Поиск по сайту",
    directionsTitle: "Основные направления",
    directionsNote: "Вместе с жителями и организациями",
    projectsTitle: "Проекты и акции",
    calendarEyebrow: "Афиша и отчёты",
    calendarTitle: "Календарь мероприятий",
    calendarNote: "В календаре собраны даты опубликованных отчётов и мероприятий организации.",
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
    audienceTitle: "Как обратиться в организацию",
    audienceVkSuffix: "в ВК",
    mapTitle: "Пункты приёма шин в Тульской области",
    mapIntro: "Выберите адрес из списка или нажмите на метку. В списке собраны площадки в 26 муниципалитетах по публикации «Экологической защиты».",
    tireCollectionLink: "Список адресов в ВК",
    mapNote: "На карте отмечены пункты с подтверждёнными координатами. Перед поездкой уточните, работает ли площадка и на каких условиях принимают шины.",
    contactsTitle: "Контакты",
    footerQuestion: "Задать вопрос",
  },
  impact: { title: "Организация в цифрах", intro: "Работаем с 2013 года. Результаты отдельных проектов — из опубликованных отчётов организации.", note: "Сводную статистику за все годы работы можно запросить у организации.", stats: [
    { value: "2013", label: "год начала работы", source: "", url: "" },
    { value: "≈900 кг", label: "крышечек за один вывоз акции «Крышка-крутышка»", source: "Отчёт об акции ↗", url: "https://vk.ru/wall-58975008_6904" },
    { value: "11", label: "школьных команд во втором туре игры «Час Земли»", source: "Отчёт об игре ↗", url: "https://vk.ru/wall-58975008_6911" },
    { value: "2 класса", label: "на одном из занятий «Юного эколога» в Новогуровском", source: "Отчёт о занятии ↗", url: "https://vk.ru/wall-58975008_6901" },
  ] },
  control: { title: "Общественный экоконтроль", intro: "Обращения жителей, вопросы промышленной экологии и взаимодействие с надзорными органами.", instructions: "Для обращения укажите место, дату, описание проблемы и приложите фотографии. Напишите контактному лицу организации во ВКонтакте.", image: "vk/6902-457258745.webp" },
  about: {
    paragraphs: [
      "«Экологическая защита» — тульская региональная общественная организация. Мы проводим экологические занятия и акции, собираем вторсырьё и поднимаем вопросы о влиянии промышленности на окружающую среду.",
      "На занятиях «Юного эколога» школьники разбираются, что происходит с отходами после сортировки, и учатся помогать зимующим птицам: развешивают кормушки и следят, чтобы в них оставался корм. В Новомосковске семиклассники решают экологические задачи в командной игре «Час Земли».",
      "В акции «Крышка-крутышка» участвуют школы, детские сады и семьи. Собранные крышечки отправляем на переработку, а вырученные средства направляем в ТРОО «Феникс», которая помогает семьям с детьми с инвалидностью.",
      "Чтобы жителям было проще сдавать старые шины, мы собрали адреса площадок в 26 муниципалитетах Тульской области.",
    ],
    brandMeaning: "В основе нашего знака — Тульский кремль, щит и лист. Они объединяют родной регион, защиту природы и связь человека с окружающей средой и промышленностью.",
    team: [
      { name: "Вадим Баранов", role: "Председатель организации" },
      { name: "Екатерина Набокова", role: "Руководитель проектной деятельности" },
      { name: "Диляра Адрианова", role: "Руководитель образовательных проектов" },
    ],
  },
  contacts: { phone: "+7 (910) 553-24-22", phoneHref: "tel:+79105532422", chair: "Председатель · Вадим Баранов", vkContact: "Вадим Баранов", vkContactUrl: "https://vk.ru/wadimtula", group: "vk.ru/ecozaschita", groupUrl: "https://vk.ru/ecozaschita" },
};

export function readSiteData(): SiteData {
  return initialSiteData;
}
