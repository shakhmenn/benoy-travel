import { Tour } from './types';
import { IMG_KEZENOY, IMG_GAMSUTL, IMG_TSOI_PEDE, IMG_DOMBAY } from './assets/images';

// Helper to generate some dates relative to today
const today = new Date();
const formatDate = (daysToAdd: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() + daysToAdd);
  return d.toISOString().split('T')[0];
};

export const TOURS: Tour[] = [
  {
    id: 'kezenoy',
    title: 'Жемчужина Кавказа: Кезеной-Ам',
    shortDescription: 'Незабываемое путешествие к самому большому высокогорному озеру Северного Кавказа.',
    description: 'Озеро Кезеной-Ам удивит вас своим бирюзовым цветом и величием окружающих гор. Мы посетим древний город стражников Хой, насладимся местной кухней и сделаем сотни потрясающих фотографий. Тур подходит для семей с детьми.',
    price: 3500,
    duration: '1 день',
    difficulty: 'Легкий',
    location: 'Чеченская Республика',
    image: IMG_KEZENOY,
    included: ['Трансфер', 'Гид', 'Обед', 'Входные билеты'],
    dates: [
      { date: formatDate(2), status: 'booked', spotsLeft: 0 },
      { date: formatDate(5), status: 'available', spotsLeft: 8 },
      { date: formatDate(6), status: 'limited', spotsLeft: 2 },
      { date: formatDate(12), status: 'available', spotsLeft: 10 },
      { date: formatDate(13), status: 'available', spotsLeft: 10 },
      { date: formatDate(20), status: 'booked', spotsLeft: 0 },
    ]
  },
  {
    id: 'gamsutl',
    title: 'Призрак в облаках: Гамсутль',
    shortDescription: 'Поход в знаменитый заброшенный аул, кавказский Мачу-Пикчу.',
    description: 'Гамсутль — это история, застывшая в камне. Мы поднимемся пешком по живописной тропе (около 1.5 часов), увидим невероятные панорамы Дагестана и посетим Гунибскую крепость. Требуется удобная обувь.',
    price: 4500,
    duration: '1 день (выезд 6:00)',
    difficulty: 'Средний',
    location: 'Дагестан',
    image: IMG_GAMSUTL,
    included: ['Трансфер из Грозного', 'Гид-проводник', 'Чай на вершине'],
    dates: [
      { date: formatDate(3), status: 'available', spotsLeft: 6 },
      { date: formatDate(10), status: 'available', spotsLeft: 12 },
      { date: formatDate(17), status: 'limited', spotsLeft: 3 },
    ]
  },
  {
    id: 'tsoi-pede',
    title: 'Город Мертвых: Цой-Педе',
    shortDescription: 'Экспедиция в одно из самых труднодоступных и загадочных мест.',
    description: 'Цой-Педе — один из крупнейших средневековых некрополей на Кавказе. Путь лежит через Аргунское ущелье, мимо Ушкалойских башен. Это путешествие вглубь истории и дикой природы.',
    price: 5000,
    duration: '1 день',
    difficulty: 'Средний',
    location: 'Чеченская Республика (погранзона)',
    image: IMG_TSOI_PEDE,
    included: ['Трансфер (внедорожник)', 'Гид', 'Оформление пропуска'],
    dates: [
      { date: formatDate(4), status: 'available', spotsLeft: 4 },
      { date: formatDate(11), status: 'booked', spotsLeft: 0 },
    ]
  },
  {
    id: 'dombay',
    title: 'Величие Домбая',
    shortDescription: 'Двухдневный тур на горнолыжный курорт с проживанием.',
    description: 'Домбай прекрасен в любое время года. Канатные дороги, водопады, ледники и хвойные леса. В стоимость включен трансфер, проживание в отеле 3* и завтраки.',
    price: 12000,
    duration: '2 дня / 1 ночь',
    difficulty: 'Легкий',
    location: 'Карачаево-Черкесия',
    image: IMG_DOMBAY,
    included: ['Трансфер', 'Отель', 'Завтраки', 'Гид'],
    dates: [
      { date: formatDate(7), status: 'available', spotsLeft: 10 },
      { date: formatDate(14), status: 'available', spotsLeft: 8 },
    ]
  }
];

export const COMPANY_INFO = {
  phone: "+7 (999) 123-45-67",
  email: "info@benoy-travel.ru",
  address: "г. Грозный, пр. Путина 1",
  socials: {
    instagram: "#",
    telegram: "#"
  }
};