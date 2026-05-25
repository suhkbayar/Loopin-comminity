export type CommunityPlan = {
  id: string;
  title: string;
  price: string;
  note: string;
};

export type CommunityEvent = {
  id: string;
  communityId: string;
  title: string;
  summary: string;
  description: string;
  coverImage: string;
  dateLabel: string;
  timeLabel: string;
  location: string;
  mapLink: string;
  attendeeCount: number;
  maxParticipants: number;
  standardPrice: number;
  vipPrice: number;
  hostName: string;
  hostRole: string;
};

export type Community = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  coverImage: string;
  location: string;
  priceLabel: string;
  members: number;
  rating: number;
  verified: boolean;
  nextEvent: string;
  intro: string;
  schedule: Array<{ day: string; activity: string }>;
  benefits: string[];
  rules: string[];
  plans: CommunityPlan[];
};

export type UserBadge = {
  id: string;
  label: string;
  description: string;
};

export type UserMedal = {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  tone: 'gold' | 'silver' | 'coral';
};

export const interests = [
  'Өглөөний гүйлт',
  'Уулын алхалт',
  'Кофе уулзалт',
  'Бүжиг',
  'Хэлний клуб',
  'Стартап',
  'Фитнес',
  'Сайн дурын ажил',
  'Теннис',
  'Мото',
  'CS:GO',
  'Сагсан бөмбөг',
  'Волейбол',
  'Хөлбөмбөг',
  'Скүтер',
];

export const communities: Community[] = [
  {
    id: 'morning-run',
    name: 'Өглөөний Гүйлтийн Бүлгэм',
    category: 'Идэвхтэй амьдрал',
    tagline: '09:00 цагаас өмнө гүйж, кофе ууж, өдрөө эрч хүчтэй эхэлье.',
    coverImage:
      'https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=1200&q=80',
    location: 'National Garden Park, Улаанбаатар',
    priceLabel: '5,000₮-өөс эхэлнэ',
    members: 428,
    rating: 4.9,
    verified: true,
    nextEvent: 'Маргааш • 08:00',
    intro:
      'Өглөөгөө утгатай, эрч хүчтэй эхлүүлэхийг хүсдэг хүмүүст зориулсан бүлгэм. Гишүүд хамтдаа гүйж, дараа нь кофе уунгаа ярилцаж, бие биеэ дэмжин тогтвортой дадал бүтээдэг.',
    schedule: [
      { day: 'Даваа-Баасан', activity: '08:00 Өглөөний гүйлт + сунгалт' },
      { day: 'Лхагва', activity: 'Гүйлтийн дараах Кофе & Яриа' },
      { day: 'Баасан', activity: 'Хөнгөн бүжиг, танилцах уулзалт' },
      { day: 'Бямба', activity: 'Амралтын өдрийн алхалт эсвэл паркийн сорилт' },
      { day: 'Ням', activity: 'Чөлөөт уулзалт эсвэл бие даасан гүйлт' },
    ],
    benefits: [
      'Тогтвортой өглөөний хэв маяг бий болгоно',
      'Шинэ хүмүүстэй тайван, энгийн орчинд танилцана',
      'Хамтрагч coffee shop-уудын хөнгөлөлт эдэлнэ',
      'Ирц болон дарааллаа хадгалж, тэмдэг цуглуулна',
    ],
    rules: [
      'Гүйлт эхлэхээс 10 минутын өмнө ирэх',
      'Хурдны бүлэг болон анх удаа орж буй гишүүдийг хүндлэх',
      'Ирцийн оноогоо авахын тулд апп дотроо ирцээ баталгаажуулах',
    ],
    plans: [
      { id: 'single', title: 'Нэг удаагийн оролцоо', price: '5,000₮', note: '1 арга хэмжээнд оролцох эрх' },
      { id: 'monthly', title: 'Сарын гишүүн', price: '49,000₮', note: 'Ажлын өдрийн бүх гүйлтэд оролцоно' },
      { id: 'premium', title: 'Дээд багц', price: '99,000₮', note: 'Алхалт, нийгмийн уулзалт, тусгай давуу эрхтэй' },
    ],
  },
  {
    id: 'coffee-talk',
    name: 'Кофе ба Ярианы Тойрог',
    category: 'Нийгмийн холбоо',
    tagline: 'Утга учиртай яриа өрнүүлэхээр төлөвлөсөн кофе уулзалтууд.',
    coverImage:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    location: 'Downtown Roasters, Улаанбаатар',
    priceLabel: '12,000₮-өөс эхэлнэ',
    members: 216,
    rating: 4.8,
    verified: true,
    nextEvent: 'Лха • 19:00',
    intro:
      'Ажлын дараа шинэ хүрээлэлтэй болохыг хүсдэг хүмүүст хамгийн амар, таатай эхлэл болох бүлгэм.',
    schedule: [
      { day: 'Лхагва', activity: 'Сэдэвчилсэн кофе уулзалт' },
      { day: 'Баасан', activity: 'Бүтээлч танилцах үдэш' },
      { day: 'Сар бүр', activity: 'Зочин зохион байгуулагчтай онцгой уулзалт' },
    ],
    benefits: [
      'Сэтгэл нийлсэн хүмүүстэй хурдан танилцана',
      'Зохион байгуулагч чиглүүлсэн ярианы урсгалтай',
      'Аюулгүй, баталгаажсан танилцах орчин',
    ],
    rules: [
      'Танилцах хэсгийн үеэр утсаа хойш тавих',
      'Ялгаатай байдлыг хүндэтгэж, хувийн мэдээллийг хадгалах',
    ],
    plans: [
      { id: 'first-cup', title: 'Анхны аяга', price: '12,000₮', note: '1 удаагийн зохион байгуулагчтай уулзалт' },
      { id: 'club-pass', title: 'Клубийн эрх', price: '39,000₮', note: 'Сард 4 уулзалтад оролцоно' },
    ],
  },
  {
    id: 'weekend-hike',
    name: 'Амралтын Өдрийн Алхалтын Клуб',
    category: 'Гадаах адал явдал',
    tagline: 'Цэвэр агаар, өглөөний зам, илүү идэвхтэй амралтын өдрийн хэмнэл.',
    coverImage:
      'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=80',
    location: 'Богд Хан уулын маршрутууд',
    priceLabel: '15,000₮-өөс эхэлнэ',
    members: 301,
    rating: 4.9,
    verified: true,
    nextEvent: 'Бям • 06:30',
    intro:
      'Анхлан оролцогч болон тогтмол алхдаг хүмүүст зориулсан, маршрутын чиглүүлэг, аюулгүй байдлын заавар, зохион байгуулагчийн дэмжлэгтэй гадаах адал явдлын бүлгэм.',
    schedule: [
      { day: 'Бямба', activity: 'Өглөөний нар мандах үеийн алхалт' },
      { day: 'Ням', activity: 'Тайван хэмнэлтэй үзэмжит алхалт' },
      { day: 'Сар бүр', activity: 'Ахисан түвшний уулын сорилт' },
    ],
    benefits: [
      'Амралтын өдрийн найдвартай төлөвлөгөөтэй болно',
      'Маршрут мэддэг зохион байгуулагчийн дэмжлэг авна',
      'Гадаах аяллын хэрэгслийн хамтрагчдын хөнгөлөлт эдэлнэ',
    ],
    rules: [
      'Ус болон цаг агаарт тохирсон хэрэгслээ авчрах',
      'Чиглүүлэгтэй маршрут дээр багаасаа салахгүй байх',
    ],
    plans: [
      { id: 'trail-pass', title: 'Маршрутын эрх', price: '15,000₮', note: '1 удаагийн чиглүүлэгтэй алхалт' },
      { id: 'outdoor-loop', title: 'Аяллын багц', price: '59,000₮', note: '4 алхалт + хамтрагчийн давуу эрх' },
    ],
  },
  {
    id: 'sunset-tennis',
    name: 'Sunset Tennis Crew',
    category: 'Ракет спорт',
    tagline: 'Ажлын дараа хөнгөн тоглолт, дасгал, шинэ хамтрагчид.',
    coverImage:
      'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1200&q=80',
    location: 'River Garden Tennis Court',
    priceLabel: '18,000₮-өөс эхэлнэ',
    members: 142,
    rating: 4.7,
    verified: true,
    nextEvent: 'Пүр • 19:00',
    intro:
      'Анхан болон дунд түвшний тоглогчдод зориулсан, coach-led warmup, doubles rotation, social cooldown бүхий теннисний бүлгэм.',
    schedule: [
      { day: 'Мягмар', activity: 'Техникийн суурь дасгал' },
      { day: 'Пүрэв', activity: 'Doubles night' },
      { day: 'Ням', activity: 'Friendly ladder match' },
    ],
    benefits: [
      'Тогтмол partner олох боломжтой',
      'Анхан шатны техникээ сайжруулна',
      'Ракет түрээс болон court discount ашиглана',
    ],
    rules: [
      'Court дээр 10 минутын өмнө бэлэн байх',
      'Ээлжээ хүндэтгэж, doubles rotation мөрдөх',
    ],
    plans: [
      { id: 'tennis-drop', title: 'Нэг удаагийн тоглолт', price: '18,000₮', note: '1 session + court access' },
      { id: 'tennis-month', title: 'Сарын эрх', price: '69,000₮', note: '7 хоногт 2 удаа тоглоно' },
    ],
  },
  {
    id: 'night-riders',
    name: 'Night Riders Moto Club',
    category: 'Ride community',
    tagline: 'Хотын шөнийн ride, аюулгүй маршрут, сонирхол нэгт нөхөд.',
    coverImage:
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80',
    location: 'Zaisan Square meetup point',
    priceLabel: '25,000₮-өөс эхэлнэ',
    members: 96,
    rating: 4.8,
    verified: true,
    nextEvent: 'Баа • 21:00',
    intro:
      'Мото сонирхогчдод зориулсан route briefing, safety check, photo stop, coffee stop-той шөнийн ride community.',
    schedule: [
      { day: 'Баасан', activity: 'Night city ride' },
      { day: 'Ням', activity: 'Outskirts breakfast ride' },
      { day: 'Сар бүр', activity: 'Gear talk & maintenance meetup' },
    ],
    benefits: [
      'Аюулгүй, зохион байгуулалттай route-тэй',
      'Шинэ rider-үүдтэй хурдан холбоо тогтооно',
      'Gear partner-уудын тусгай хямдралтай',
    ],
    rules: [
      'Helmet болон хамгаалалтын хэрэгслээ бүрэн өмсөх',
      'Group formation болон speed rule мөрдөх',
    ],
    plans: [
      { id: 'moto-ride', title: 'Ride pass', price: '25,000₮', note: '1 зохион байгуулалттай ride' },
      { id: 'moto-core', title: 'Core member', price: '79,000₮', note: 'Сарын 4 ride + partner perks' },
    ],
  },
  {
    id: 'gg-arena',
    name: 'GG Arena CS Squad',
    category: 'Gaming',
    tagline: 'Scrim, rank push, LAN night бүгдийг нэг дор.',
    coverImage:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
    location: 'Shangri-La Esports Zone',
    priceLabel: '15,000₮-өөс эхэлнэ',
    members: 188,
    rating: 4.9,
    verified: true,
    nextEvent: 'Бям • 18:00',
    intro:
      'CS:GO болон CS2 тоглогчдод зориулсан scrim night, aim practice, mini tournament, team matchmaking бүхий gaming бүлгэм.',
    schedule: [
      { day: 'Лхагва', activity: 'Aim lab + demo review' },
      { day: 'Баасан', activity: '5v5 scrim night' },
      { day: 'Бямба', activity: 'Weekend mini cup' },
    ],
    benefits: [
      'Rank push хийх тогтвортой squad олдоно',
      'LAN орчинд тоглож, танилын хүрээгээ тэлнэ',
      'Coach review болон VOD feedback авна',
    ],
    rules: [
      'Toxic харилцаа гаргахгүй байх',
      'Тэмцээний цагт дор хаяж 15 минутын өмнө ирэх',
    ],
    plans: [
      { id: 'cs-night', title: 'Game night pass', price: '15,000₮', note: '1 scrim night + PC time' },
      { id: 'cs-pro', title: 'Squad member', price: '55,000₮', note: 'Сарын league + bootcamp access' },
    ],
  },
  {
    id: 'hoops-hub',
    name: 'Hoops Hub Basketball',
    category: 'Team sport',
    tagline: 'Open run, drills, full-court game, community energy.',
    coverImage:
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80',
    location: 'Encanto Sports Hall',
    priceLabel: '12,000₮-өөс эхэлнэ',
    members: 264,
    rating: 4.8,
    verified: true,
    nextEvent: 'Лха • 20:30',
    intro:
      'Сагсан бөмбөг сонирхогчдод зориулсан open gym, skills drill, half-court болон full-court тоглолт хосолсон идэвхтэй бүлгэм.',
    schedule: [
      { day: 'Лхагва', activity: 'Midweek open run' },
      { day: 'Баасан', activity: 'Skills & shooting clinic' },
      { day: 'Ням', activity: 'Community league game' },
    ],
    benefits: [
      'Тогтмол баг болон sparring partner-тай болно',
      'Fitness, coordination хоёуланг нь сайжруулна',
      'Highlight reel, photo content авна',
    ],
    rules: [
      'Indoor shoes заавал өмсөх',
      'Hard foul болон хэрүүл маргаанаас зайлсхийх',
    ],
    plans: [
      { id: 'ball-drop', title: 'Open run', price: '12,000₮', note: '1 court session' },
      { id: 'ball-month', title: 'League member', price: '59,000₮', note: 'Сарын тоглолт, drill, league access' },
    ],
  },
  {
    id: 'volley-vibe',
    name: 'Volley Vibe Club',
    category: 'Team sport',
    tagline: 'Indoor volley, mixed teams, stress-free social competition.',
    coverImage:
      'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=1200&q=80',
    location: 'Misheel Sports Center',
    priceLabel: '10,000₮-өөс эхэлнэ',
    members: 173,
    rating: 4.7,
    verified: true,
    nextEvent: 'Мяг • 19:30',
    intro:
      'Volleyball сонирхогчдод зориулсан warmup, serve practice, mixed team friendly match бүхий эерэг уур амьсгалтай бүлгэм.',
    schedule: [
      { day: 'Мягмар', activity: 'Serve & receive drills' },
      { day: 'Пүрэв', activity: 'Mixed team scrim' },
      { day: 'Бямба', activity: 'Mini tournament' },
    ],
    benefits: [
      'Багийн спортын харилцаа, rhythm сайжирна',
      'Анхан шатнаас ахисан түвшин хүртэл нээлттэй',
      'Тогтмол indoor venue-тэй',
    ],
    rules: [
      'Rotation sequence мөрдөх',
      'Багийн гишүүдтэйгээ хүндэтгэлтэй харилцах',
    ],
    plans: [
      { id: 'volley-pass', title: 'Session pass', price: '10,000₮', note: '1 удаагийн indoor volley session' },
      { id: 'volley-month', title: 'Club эрх', price: '45,000₮', note: '7 хоногт 2 удаа оролцоно' },
    ],
  },
  {
    id: 'football-fridays',
    name: 'Football Fridays',
    category: 'Team sport',
    tagline: '7v7 friendly match, after-work football, team spirit.',
    coverImage:
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
    location: 'Marshall Town Arena',
    priceLabel: '14,000₮-өөс эхэлнэ',
    members: 229,
    rating: 4.8,
    verified: true,
    nextEvent: 'Баа • 20:00',
    intro:
      'Ажлын дараах 7v7 friendly game, tactical warmup, mixed-level players-тэй хөлбөмбөгийн бүлгэм.',
    schedule: [
      { day: 'Баасан', activity: 'After-work football match' },
      { day: 'Ням', activity: 'Skills + finishing practice' },
      { day: 'Сар бүр', activity: 'Inter-community cup' },
    ],
    benefits: [
      'Багийн тоглолтын rhythm болон cardio сайжирна',
      'Тогтмол match day-тэй болно',
      'Goal cam болон stat tracking-тэй',
    ],
    rules: [
      'Shin guard, proper shoes ашиглах',
      'Fair play болон referee rule хүндэтгэх',
    ],
    plans: [
      { id: 'foot-match', title: 'Match pass', price: '14,000₮', note: '1 friendly match' },
      { id: 'foot-club', title: 'Weekly squad', price: '52,000₮', note: 'Сарын тоглолт, training session' },
    ],
  },
  {
    id: 'scooter-sunday',
    name: 'Scooter Sunday Ride',
    category: 'Urban ride',
    tagline: 'City cruise, photo stop, cafe break, smooth weekend vibe.',
    coverImage:
      'https://images.unsplash.com/photo-1529429617124-aee711a5ac1c?auto=format&fit=crop&w=1200&q=80',
    location: 'National Park east gate',
    priceLabel: '8,000₮-өөс эхэлнэ',
    members: 117,
    rating: 4.6,
    verified: true,
    nextEvent: 'Ням • 16:00',
    intro:
      'E-scooter болон kick scooter сонирхогчдод зориулсан city route, safety reminder, sunset cafe stop-той weekend ride бүлгэм.',
    schedule: [
      { day: 'Ням', activity: 'Sunset city ride' },
      { day: 'Сар бүр', activity: 'Long route challenge' },
      { day: 'Тусгай', activity: 'Photo ride + cafe collab' },
    ],
    benefits: [
      'Хот доторх шинэлэг route-үүдээр явна',
      'Шинэ rider-үүдтэй аюулгүйгээр танилцана',
      'Cafe collab болон partner perks авна',
    ],
    rules: [
      'Reflective gear эсвэл гэрэлтэй явах',
      'Замын хөдөлгөөний дүрэм мөрдөх',
    ],
    plans: [
      { id: 'scoot-ride', title: 'Ride ticket', price: '8,000₮', note: '1 city cruise session' },
      { id: 'scoot-loop', title: 'Weekend rider', price: '29,000₮', note: 'Сарын ride + collab perk' },
    ],
  },
  // Сургалт категорийн бүлгэмүүд
  {
    id: 'code-camp',
    name: 'Code Camp UB',
    category: 'Сургалт',
    tagline: 'Бодит төслөөр суралцаж, хамтдаа ахиж, ажил олоорой.',
    coverImage:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80',
    location: 'Colab Space, Сүхбаатар дүүрэг',
    priceLabel: '25,000₮-өөс эхэлнэ',
    members: 342,
    rating: 4.9,
    verified: true,
    nextEvent: 'Лха • 18:00',
    intro:
      'Веб хөгжүүлэлт, мобайл апп, өгөгдлийн шинжилгээ зэрэг чиглэлээр бодит төслөөр суралцах, менторын дэмжлэгтэй coding community.',
    schedule: [
      { day: 'Лхагва', activity: 'Project build session' },
      { day: 'Баасан', activity: 'Code review & feedback' },
      { day: 'Бямба', activity: 'Hackathon mini sprint' },
    ],
    benefits: [
      'Бодит ажлын туршлага, portfolio бүтээнэ',
      'Мэргэжлийн ментороос заавар авна',
      'IT компаниудтай холбогдох боломжтой',
    ],
    rules: [
      'Laptop болон tool-оо бэлдэж ирэх',
      'Код нь хувийн хүчин чармайлтаар байх',
    ],
    plans: [
      { id: 'code-session', title: 'Нэг удаагийн session', price: '25,000₮', note: '1 build session + mentoring' },
      { id: 'code-month', title: 'Сарын гишүүн', price: '89,000₮', note: 'Бүх session + career support' },
    ],
  },
  {
    id: 'english-circle',
    name: 'English Speaking Circle',
    category: 'Сургалт',
    tagline: 'Хэлний саадыг давж, итгэлтэйгээр ярьж сур.',
    coverImage:
      'https://images.unsplash.com/photo-1543269664-7eef42226a21?auto=format&fit=crop&w=1200&q=80',
    location: 'British Council, Улаанбаатар',
    priceLabel: '15,000₮-өөс эхэлнэ',
    members: 278,
    rating: 4.8,
    verified: true,
    nextEvent: 'Мяг • 19:00',
    intro:
      'Англи хэлний ярианы клуб — дебат, topic discussion, role play дасгалаар итгэлтэйгээр ярих чадвараа хөгжүүл.',
    schedule: [
      { day: 'Мягмар', activity: 'Topic debate session' },
      { day: 'Пүрэв', activity: 'Presentation practice' },
      { day: 'Бямба', activity: 'Movie & discussion night' },
    ],
    benefits: [
      'Speaking confidence эрс дээшилнэ',
      'IELTS, TOEFL бэлтгэлд тусална',
      'Гадаадын оюутан, ажилтантай танилцана',
    ],
    rules: [
      'Session дотор зөвхөн англи хэлээр ярих',
      'Бусдыг тасалдуулахгүй байх',
    ],
    plans: [
      { id: 'eng-drop', title: 'Нэг удаагийн клуб', price: '15,000₮', note: '1 speaking session' },
      { id: 'eng-month', title: 'Сарын эрх', price: '55,000₮', note: 'Бүх session + feedback' },
    ],
  },
  {
    id: 'design-lab',
    name: 'UX Design Lab',
    category: 'Сургалт',
    tagline: 'Дизайн сэтгэлгээ, хэрэглэгчийн туршлагыг практикт эзэмш.',
    coverImage:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80',
    location: 'Impact Hub, Чингэлтэй дүүрэг',
    priceLabel: '30,000₮-өөс эхэлнэ',
    members: 196,
    rating: 4.7,
    verified: true,
    nextEvent: 'Пүр • 17:30',
    intro:
      'UI/UX дизайны суурь болон ахисан түвшний мэдлэгийг Figma, design system, user research-ийн дасгалаар практикт эзэмшинэ.',
    schedule: [
      { day: 'Пүрэв', activity: 'Figma workshop' },
      { day: 'Бямба', activity: 'Portfolio critique session' },
      { day: 'Сар бүр', activity: 'Industry design talk' },
    ],
    benefits: [
      'Figma, Prototyping чадварыг дадлагаар эзэмшинэ',
      'Мэргэжлийн дизайнераас шүүмж авна',
      'Ажлын байрны portfolio бүтээнэ',
    ],
    rules: [
      'Figma account урьдчилан нээж ирэх',
      'Critique session дээр бүтээлч хандлага барих',
    ],
    plans: [
      { id: 'design-class', title: 'Нэг workshop', price: '30,000₮', note: '1 hands-on session' },
      { id: 'design-pro', title: 'Pro гишүүн', price: '95,000₮', note: 'Бүх workshop + mentoring' },
    ],
  },
  {
    id: 'finance-club',
    name: 'Personal Finance Club',
    category: 'Сургалт',
    tagline: 'Мөнгөө удирдаж сур, санхүүгийн эрх чөлөөнд хүр.',
    coverImage:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    location: 'Khan Bank Conference Hall',
    priceLabel: '20,000₮-өөс эхэлнэ',
    members: 231,
    rating: 4.8,
    verified: true,
    nextEvent: 'Баа • 19:00',
    intro:
      'Хувийн санхүү, хөрөнгө оруулалт, төсөв гаргах, зээл удирдах зэрэг амьдрал дахь санхүүгийн шийдвэрүүдийг практик байдлаар сурна.',
    schedule: [
      { day: 'Баасан', activity: 'Investment basics talk' },
      { day: 'Ням', activity: 'Budget & savings workshop' },
      { day: 'Сар бүр', activity: 'Guest speaker: финансчин' },
    ],
    benefits: [
      'Хувийн санхүүгийн мэдлэг бодитоор нэмэгдэнэ',
      'Хөрөнгө оруулалтын суурь ойлголт бүрдэнэ',
      'Санхүүгийн зөвлөхтэй холбогдох боломж',
    ],
    rules: [
      'Асуулт, хэлэлцүүлгийг дэмжих',
      'Хувийн санхүүгийн мэдээллийг хүндэтгэлтэй хадгалах',
    ],
    plans: [
      { id: 'fin-talk', title: 'Нэг удаагийн лекц', price: '20,000₮', note: '1 talk + material' },
      { id: 'fin-club', title: 'Клубийн гишүүн', price: '65,000₮', note: 'Сарын бүх session + зөвлөгөө' },
    ],
  },
];

export const events: CommunityEvent[] = [
  {
    id: 'sunrise-sprint',
    communityId: 'morning-run',
    title: 'Өглөөний Спринт + Кофе',
    summary: '7 хоногоо 5 км гүйлт болон дараах кофе уулзалтаар эхлүүлээрэй.',
    description:
      'Чиглүүлэгтэй 5 км-ийн хамтын гүйлт, дараах сунгалт, кофе болон богино танилцах яриатай өглөөний арга хэмжээ. Тогтмол гүйж хэвшихийг хүсдэг шинэ болон туршлагатай оролцогчдод тохиромжтой.',
    coverImage:
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=80',
    dateLabel: '5-р сарын 12, Даваа',
    timeLabel: '08:00 - 09:30',
    location: 'National Garden Park-ийн төв хаалга',
    mapLink: 'https://maps.google.com/?q=National+Garden+Park+Ulaanbaatar',
    attendeeCount: 48,
    maxParticipants: 80,
    standardPrice: 10000,
    vipPrice: 30000,
    hostName: 'Anu Tseren',
    hostRole: 'Ахлах зохион байгуулагч',
  },
  {
    id: 'coffee-chemistry',
    communityId: 'coffee-talk',
    title: 'Кофе Chemistry Үдэш',
    summary: 'Шинэ танил, дулаан ярианд зориулсан тав тухтай оройн уулзалт.',
    description:
      'Ширээ бүрт яриа эхлүүлэх чиглүүлэг, хөнгөн танилцах дасгал, уур амьсгал хөтлөх зохион байгуулагч ажиллана. Хотод шинээр ирсэн эсвэл хүрээллээ тэлэхийг хүсдэг хүмүүст яг тохирно.',
    coverImage:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
    dateLabel: '5-р сарын 14, Лхагва',
    timeLabel: '19:00 - 21:00',
    location: 'Downtown Roasters-ийн 2-р давхар',
    mapLink: 'https://maps.google.com/?q=Downtown+Roasters+Ulaanbaatar',
    attendeeCount: 28,
    maxParticipants: 40,
    standardPrice: 18000,
    vipPrice: 35000,
    hostName: 'Nomin Enkh',
    hostRole: 'Бүлгэмийн зохицуулагч',
  },
  {
    id: 'bogd-sunrise',
    communityId: 'weekend-hike',
    title: 'Богд Уулын Өглөөний Алхалт',
    summary: 'Амралтын өдрийн үзэмжтэй маршрут, өглөөний цайтай уулын алхалт.',
    description:
      'Аюулгүй байдлын заавар, зураг авах зогсолт, буусны дараах өглөөний цайны сонголттой өглөөний алхалт.',
    coverImage:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    dateLabel: '5-р сарын 17, Бямба',
    timeLabel: '06:30 - 10:30',
    location: 'Богд Хан уулын эхлэх цэг',
    mapLink: 'https://maps.google.com/?q=Bogd+Khan+Uul',
    attendeeCount: 34,
    maxParticipants: 50,
    standardPrice: 22000,
    vipPrice: 42000,
    hostName: 'Temuulen Bat',
    hostRole: 'Маршрут ахлагч',
  },
  {
    id: 'tennis-thursday',
    communityId: 'sunset-tennis',
    title: 'Sunset Doubles Night',
    summary: 'Оройн doubles тоглолт, coach warmup, social cooldown.',
    description:
      'Анхан болон дунд түвшний тоглогчдод зориулсан doubles rotation, serve practice, match play бүхий court event.',
    coverImage:
      'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=1200&q=80',
    dateLabel: '5-р сарын 15, Пүрэв',
    timeLabel: '19:00 - 21:00',
    location: 'River Garden Tennis Court',
    mapLink: 'https://maps.google.com/?q=River+Garden+Tennis+Court',
    attendeeCount: 22,
    maxParticipants: 32,
    standardPrice: 18000,
    vipPrice: 32000,
    hostName: 'Munkhjin D.',
    hostRole: 'Теннисний зохицуулагч',
  },
  {
    id: 'midnight-ride',
    communityId: 'night-riders',
    title: 'Midnight City Moto Ride',
    summary: 'Night route, photo stop, coffee halt бүхий group ride.',
    description:
      'Safety briefing хийсний дараа хотын шөнийн route-аар хамтдаа ride хийнэ. Дунд цэгт photo stop, төгсгөлд coffee halt-той.',
    coverImage:
      'https://images.unsplash.com/photo-1517846693594-1567da72af75?auto=format&fit=crop&w=1200&q=80',
    dateLabel: '5-р сарын 16, Баасан',
    timeLabel: '21:00 - 23:30',
    location: 'Zaisan Square meetup point',
    mapLink: 'https://maps.google.com/?q=Zaisan+Square+Ulaanbaatar',
    attendeeCount: 17,
    maxParticipants: 24,
    standardPrice: 25000,
    vipPrice: 45000,
    hostName: 'Bilguun T.',
    hostRole: 'Ride captain',
  },
  {
    id: 'cs-lan-night',
    communityId: 'gg-arena',
    title: 'Friday LAN Scrim',
    summary: '5v5 scrim, rank squad, mini MVP challenge.',
    description:
      'Balanced teams үүсгээд 5v5 scrim, aim challenge, short VOD review, rank squad matchmaking бүхий gaming event зохион байгуулна.',
    coverImage:
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
    dateLabel: '5-р сарын 16, Баасан',
    timeLabel: '18:30 - 22:00',
    location: 'Shangri-La Esports Zone',
    mapLink: 'https://maps.google.com/?q=Shangri-La+Ulaanbaatar',
    attendeeCount: 35,
    maxParticipants: 50,
    standardPrice: 15000,
    vipPrice: 28000,
    hostName: 'Erkhembayar G.',
    hostRole: 'Esports host',
  },
  {
    id: 'basket-open-run',
    communityId: 'hoops-hub',
    title: 'Wednesday Open Run',
    summary: 'Full-court game, shooting drill, community open gym.',
    description:
      '15 минутын shooting warmup, position-based drill, дараа нь full-court run хийгдэх community basketball event.',
    coverImage:
      'https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&w=1200&q=80',
    dateLabel: '5-р сарын 14, Лхагва',
    timeLabel: '20:30 - 22:00',
    location: 'Encanto Sports Hall',
    mapLink: 'https://maps.google.com/?q=Encanto+Sports+Hall',
    attendeeCount: 26,
    maxParticipants: 30,
    standardPrice: 12000,
    vipPrice: 22000,
    hostName: 'Tuvshin O.',
    hostRole: 'Court lead',
  },
  {
    id: 'volley-mix-night',
    communityId: 'volley-vibe',
    title: 'Mixed Team Volley Night',
    summary: 'Serve drill, mixed squad, friendly indoor match.',
    description:
      'Serve-receive practice, team shuffle, best-of-three friendly match бүхий эерэг уур амьсгалтай volleyball event.',
    coverImage:
      'https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&w=1200&q=80',
    dateLabel: '5-р сарын 13, Мягмар',
    timeLabel: '19:30 - 21:30',
    location: 'Misheel Sports Center',
    mapLink: 'https://maps.google.com/?q=Misheel+Sports+Center',
    attendeeCount: 21,
    maxParticipants: 28,
    standardPrice: 10000,
    vipPrice: 18000,
    hostName: 'Khulan B.',
    hostRole: 'Volley host',
  },
  {
    id: 'football-seven',
    communityId: 'football-fridays',
    title: 'Friday 7v7 Match Night',
    summary: 'After-work football with teams, stats, and fair play.',
    description:
      'Tactical warmup, 7v7 team draw, short halftime coaching, post-match stat recap бүхий football community night.',
    coverImage:
      'https://images.unsplash.com/photo-1552667466-07770ae110d0?auto=format&fit=crop&w=1200&q=80',
    dateLabel: '5-р сарын 16, Баасан',
    timeLabel: '20:00 - 22:00',
    location: 'Marshall Town Arena',
    mapLink: 'https://maps.google.com/?q=Marshall+Town+Arena',
    attendeeCount: 24,
    maxParticipants: 28,
    standardPrice: 14000,
    vipPrice: 24000,
    hostName: 'Batsaikhan P.',
    hostRole: 'Match organizer',
  },
  {
    id: 'scooter-sunset',
    communityId: 'scooter-sunday',
    title: 'Sunset Scooter Cruise',
    summary: 'Хотын route, cafe stop, photo moment бүхий ride.',
    description:
      'Weekend scooter ride нь short safety reminder-аар эхэлж, хотын тайван route-аар явж, төгсгөлд cafe stop болон photo moment-той өндөрлөнө.',
    coverImage:
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80',
    dateLabel: '5-р сарын 18, Ням',
    timeLabel: '16:00 - 18:00',
    location: 'National Park east gate',
    mapLink: 'https://maps.google.com/?q=National+Park+Ulaanbaatar',
    attendeeCount: 19,
    maxParticipants: 26,
    standardPrice: 8000,
    vipPrice: 15000,
    hostName: 'Saruul E.',
    hostRole: 'Ride host',
  },
  // Сургалт болон Көүч категорийн events
  {
    id: 'code-bootcamp-day',
    communityId: 'code-camp',
    title: 'Frontend Bootcamp Өдөр',
    summary: 'HTML, CSS, React суурь — нэг өдрийн эрчимт сургалт.',
    description:
      'Нэг өдрийн эрчимт frontend bootcamp: суурь HTML/CSS дасгалаас React component бүтээх хүртэл гарын авлагатай, менторын дэмжлэгтэй явна.',
    coverImage:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    dateLabel: '5-р сарын 24, Бямба',
    timeLabel: '10:00 - 17:00',
    location: 'Colab Space, Сүхбаатар дүүрэг',
    mapLink: 'https://maps.google.com/?q=Ulaanbaatar',
    attendeeCount: 31,
    maxParticipants: 40,
    standardPrice: 49000,
    vipPrice: 89000,
    hostName: 'Gantulga N.',
    hostRole: 'Lead Instructor',
  },
  {
    id: 'english-debate',
    communityId: 'english-circle',
    title: 'Oxford Debate Night',
    summary: 'Шүүгчтэй, дүрэмтэй дебат — speaking skill дараагийн түвшинд.',
    description:
      'Мэтгэлцээний дүрэмтэй Oxford-format дебат: баг сонгох, topic тараах, 20 минут бэлтгэх, дараа нь дебат явуулна. Шүүгч feedback өгнө.',
    coverImage:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80',
    dateLabel: '5-р сарын 20, Мягмар',
    timeLabel: '19:00 - 21:00',
    location: 'British Council, Улаанбаатар',
    mapLink: 'https://maps.google.com/?q=British+Council+Ulaanbaatar',
    attendeeCount: 24,
    maxParticipants: 32,
    standardPrice: 15000,
    vipPrice: 28000,
    hostName: 'Oyunerdene B.',
    hostRole: 'Facilitator',
  },
  {
    id: 'figma-workshop',
    communityId: 'design-lab',
    title: 'Figma Auto Layout Workshop',
    summary: 'Auto layout, component variants — дизайн ажлын урсгалаа хурдасга.',
    description:
      'Figma дахь auto layout болон component variants-ийн advanced хэрэглээг практик дасгалаар эзэмшинэ. Дотроо mini design challenge хийгдэнэ.',
    coverImage:
      'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?auto=format&fit=crop&w=1200&q=80',
    dateLabel: '5-р сарын 22, Пүрэв',
    timeLabel: '17:30 - 20:00',
    location: 'Impact Hub, Чингэлтэй дүүрэг',
    mapLink: 'https://maps.google.com/?q=Ulaanbaatar',
    attendeeCount: 18,
    maxParticipants: 25,
    standardPrice: 30000,
    vipPrice: 55000,
    hostName: 'Zolboo D.',
    hostRole: 'UX Designer & Mentor',
  },
  {
    id: 'invest-101',
    communityId: 'finance-club',
    title: 'Хувьцаанд хөрөнгө оруулах 101',
    summary: 'МХБ болон гадаадын зах зээлд хэрхэн эхлэх — практик лекц.',
    description:
      'Монголын Хөрөнгийн Бирж болон гадаадын зах зээлд хөрөнгө оруулах суурь мэдлэг, бодит жишээ, Q&A бүхий интерактив лекц.',
    coverImage:
      'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80',
    dateLabel: '5-р сарын 23, Баасан',
    timeLabel: '19:00 - 21:00',
    location: 'Khan Bank Conference Hall',
    mapLink: 'https://maps.google.com/?q=Khan+Bank+Ulaanbaatar',
    attendeeCount: 42,
    maxParticipants: 60,
    standardPrice: 20000,
    vipPrice: 38000,
    hostName: 'Munkh-Erdene S.',
    hostRole: 'Санхүүгийн зөвлөх',
  },
  {
    id: 'python-data',
    communityId: 'code-camp',
    title: 'Python & Data Analytics Intro',
    summary: 'Python суурь болон pandas-аар өгөгдөл шинжил — 3 цагийн workshop.',
    description:
      'Python суурь syntax болон pandas library ашиглан бодит dataset шинжлэх дасгал хийнэ. Jupyter notebook-тэй ажиллана.',
    coverImage:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    dateLabel: '5-р сарын 28, Лхагва',
    timeLabel: '18:00 - 21:00',
    location: 'Colab Space, Сүхбаатар дүүрэг',
    mapLink: 'https://maps.google.com/?q=Ulaanbaatar',
    attendeeCount: 27,
    maxParticipants: 35,
    standardPrice: 35000,
    vipPrice: 65000,
    hostName: 'Anujin T.',
    hostRole: 'Data Engineer',
  },
  {
    id: 'portfolio-critique',
    communityId: 'design-lab',
    title: 'Design Portfolio Critique',
    summary: 'Дизайны portfolio-оо мэргэжлийн нүдээр шүүлгэж, ажлын байр олоорой.',
    description:
      'Оролцогч бүр portfolio-оо 5 минут танилцуулж, мэргэжилтэн болон бусад дизайнерын шүүмжийг хүлээн авна. Ажлын байр олоход чиглэсэн зөвлөгөө өгнө.',
    coverImage:
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=80',
    dateLabel: '5-р сарын 31, Ням',
    timeLabel: '15:00 - 18:00',
    location: 'Impact Hub, Чингэлтэй дүүрэг',
    mapLink: 'https://maps.google.com/?q=Ulaanbaatar',
    attendeeCount: 14,
    maxParticipants: 20,
    standardPrice: 25000,
    vipPrice: 45000,
    hostName: 'Enkhtur G.',
    hostRole: 'Senior Product Designer',
  },
];

export const badges: UserBadge[] = [
  { id: 'first-run', label: 'Анхны гүйлт', description: 'Бүлгэмтэй анхны гүйлтээ амжилттай дуусгасан.' },
  { id: 'coffee-connector', label: 'Кофе холбогч', description: 'Нийгмийн 3 уулзалтад оролцсон.' },
  { id: '7-day', label: '7 хоног идэвхтэй', description: '7 идэвхтэй өдөр дараалан ирцээ баталгаажуулсан.' },
];

export const medals: UserMedal[] = [
  {
    id: 'best-runner',
    title: 'Шилдэг гүйгч',
    subtitle: 'Morning Run Community',
    detail: '4 долоо хоног дараалан хамгийн тогтмол ирцтэй оролцогч.',
    tone: 'gold',
  },
  {
    id: 'community-mvp',
    title: 'Community MVP',
    subtitle: 'Кофе ба Ярианы Тойрог',
    detail: 'Шинэ гишүүдтэй хамгийн олон удаа холбогдож, уулзалт идэвхжүүлсэн.',
    tone: 'coral',
  },
  {
    id: 'trail-finisher',
    title: 'Trail Finisher',
    subtitle: 'Амралтын Өдрийн Алхалтын Клуб',
    detail: '3 ахисан түвшний уулын алхалтыг амжилттай дуусгасан.',
    tone: 'silver',
  },
];

export const profile = {
  name: 'Ariunaa B.',
  location: 'Сүхбаатар дүүрэг',
  bio: 'Бодит уулзалтуудаар дамжуулж, илүү эрүүл тогтвортой хэв маяг бүтээж явна.',
  streak: 12,
  points: 1280,
  communitiesJoined: 4,
  eventsAttended: 17,
  interests: ['Гүйлт', 'Кофе', 'Уулын алхалт', 'Танилын хүрээлэл'],
};

export function getCommunityById(id: string) {
  return communities.find((item) => item.id === id);
}

export function getEventById(id: string) {
  return events.find((item) => item.id === id);
}

export function getEventsForCommunity(communityId: string) {
  return events.filter((item) => item.communityId === communityId);
}
