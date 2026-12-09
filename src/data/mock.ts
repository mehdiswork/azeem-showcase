import { DEMO_IMAGE_URI } from '../data/demoImage';
export type Category =
  | 'hosts'
  | 'food_truck'
  | 'buffet'
  | 'venues'
  | 'sweet_salty'
  | 'sacrifices';

export interface CategoryInfo {
  id: Category;
  label: string;
  emoji: string;
  image: string | number;
  /** Section title used on Home screen */
  sectionTitle: string;
  /** Approximate count of available providers (shown as "X متوفر") */
  availableCount: number;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'hosts',
    label: 'مقدم الضيافة',
    emoji: '🧑‍🍳',
    image: require('../../assets/showcase-illustration.png'),
    sectionTitle: 'مقدمو الضيافة',
    availableCount: 18,
  },
  {
    id: 'food_truck',
    label: 'فود تراك',
    emoji: '🚚',
    image: require('../../assets/showcase-illustration.png'),
    sectionTitle: 'فود تراك للضيافة',
    availableCount: 9,
  },
  {
    id: 'buffet',
    label: 'بوفيهات',
    emoji: '🥪',
    image: require('../../assets/showcase-illustration.png'),
    sectionTitle: 'تجهيز الطعام للضيافة',
    availableCount: 24,
  },
  {
    id: 'venues',
    label: 'أماكن الضيافة',
    emoji: '🏛',
    image: require('../../assets/showcase-illustration.png'),
    sectionTitle: 'خدمات ضيافة بالرياض',
    availableCount: 32,
  },
  {
    id: 'sweet_salty',
    label: 'حلي و مالح',
    emoji: '🧁',
    image: require('../../assets/showcase-illustration.png'),
    sectionTitle: 'حلي و مالح للضيافة',
    availableCount: 15,
  },
  {
    id: 'sacrifices',
    label: 'ذبائح',
    emoji: '🥩',
    image: require('../../assets/showcase-illustration.png'),
    sectionTitle: 'الذبائح للضيافة',
    availableCount: 7,
  },
];

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  avatar?: string;
  city: string;
  address: string;
}

export const MOCK_USER: User = {
  id: 'u-1',
  firstName: 'تجريبي',
  lastName: 'تجريبي',
  phone: '+966 45 85 96',
  city: 'الرياض',
  address: 'تجريبي',
};

export const SAUDI_CITIES = [
  'الرياض',
  'جدة',
  'الدمام',
  'مكة المكرمة',
  'المدينة المنورة',
  'الطائف',
  'تبوك',
  'أبها',
  'الخبر',
  'بريدة',
];

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  variant: 'primary' | 'sand';
  image: string | number;
}

export const BANNERS: Banner[] = [
  {
    id: 'b1',
    title: 'الحقّ ضيافتك',
    subtitle: 'جهّز كل شيء بسرعة من مكان واحد وتوصيل سريع',
    tag: '# اعزم واترك الباقي علينا',
    variant: 'primary',
    image: require('../../assets/showcase-illustration.png'),
  },
  {
    id: 'b2',
    title: 'ضيافة على أصولها',
    subtitle: 'مجالس واستقبال بعكس كرم الضيافة',
    tag: '# اعزم واترك الباقي علينا',
    variant: 'primary',
    image: require('../../assets/showcase-illustration.png'),
  },
  {
    id: 'b3',
    title: 'باقات تستاهل التجربة',
    subtitle: 'تصفح الباقات الرائحة واطلبها بسهولة',
    tag: '# اعزم واترك الباقي علينا',
    variant: 'sand',
    image: require('../../assets/showcase-illustration.png'),
  },
];

export interface Place {
  id: string;
  name: string;
  providerId: string;
  category: Category;
  city: string;
  capacityMin: number;
  capacityMax: number;
  rating: number;
  reviewsCount: number;
  distanceKm: number;
  price: number;
  area?: number;
  cuisines: string[];
  description: string;
  rules?: string;
  images: (string | number)[];
  isVerified?: boolean;
  availableToday?: boolean;
  tags: string[];
}

export interface Provider {
  id: string;
  name: string;
  logo: string;
  city: string;
  country: string;
  isVerified: boolean;
  rating: number;
  cuisines: string[];
  description: string;
  capacityMin: number;
  capacityMax: number;
  minOrder: number;
  deliveryFee: number;
  heroImages: string[];
}

export interface Product {
  id: string;
  providerId: string;
  title: string;
  image: string;
  price: number;
  rating: number;
  reviewsCount: number;
  capacity: number;
  date?: string;
  preparationHours?: number;
  tab: string;
}

export const PROVIDERS: Provider[] = [
  {
    id: 'p1',
    name: 'مزود خدمة تجريبي 1',
    logo: DEMO_IMAGE_URI,
    city: 'الرياض',
    country: 'السعودية',
    isVerified: true,
    rating: 4.5,
    cuisines: ['إيطالي', 'مأكولات عالمية', 'مطبخ شرقي', 'أطعمة نباتية', 'أطباق منخفضة السعرات'],
    description:
      'مقدّم خدمة بوفيه احترافي يقدّم خدمات ضيافة متكاملة ومنظمة بعناية. نتميز بتنوع القوائم وجودة الطعام وحسن التقديم، مع التزام كامل بمعايير الجودة والسلامة الغذائية لتقديم تجربة لا تُنسى.',
    capacityMin: 10,
    capacityMax: 20,
    minOrder: 100,
    deliveryFee: 20,
    heroImages: [
      DEMO_IMAGE_URI,
      DEMO_IMAGE_URI,
      DEMO_IMAGE_URI,
      DEMO_IMAGE_URI,
    ],
  },
  {
    id: 'p2',
    name: 'مزود خدمة تجريبي 2',
    logo: DEMO_IMAGE_URI,
    city: 'الرياض',
    country: 'السعودية',
    isVerified: true,
    rating: 4.7,
    cuisines: ['قاعات', 'حفلات', 'استقبال'],
    description:
      'قاعة أنيقة وفخمة في قلب الرياض، مصممة للمناسبات الخاصة والحفلات الفاخرة. مساحات واسعة وديكور راقي وخدمة استثنائية تليق بمناسبتك.',
    capacityMin: 25,
    capacityMax: 100,
    minOrder: 500,
    deliveryFee: 0,
    heroImages: [
      DEMO_IMAGE_URI,
      DEMO_IMAGE_URI,
    ],
  },
  {
    id: 'p3',
    name: 'مزود خدمة تجريبي 3',
    logo: DEMO_IMAGE_URI,
    city: 'الرياض',
    country: 'السعودية',
    isVerified: true,
    rating: 4.3,
    cuisines: ['برغر', 'مشاوي', 'فود ترك'],
    description: 'فود تراك متنقل يقدم ألذ الوجبات الشهية مباشرة في مناسبتك.',
    capacityMin: 20,
    capacityMax: 80,
    minOrder: 300,
    deliveryFee: 30,
    heroImages: [
      DEMO_IMAGE_URI,
      DEMO_IMAGE_URI,
    ],
  },
  {
    id: 'p4',
    name: 'مزود خدمة تجريبي 4',
    logo: DEMO_IMAGE_URI,
    city: 'الرياض',
    country: 'السعودية',
    isVerified: false,
    rating: 4.6,
    cuisines: ['حلويات', 'كنافة', 'كيك', 'مالح'],
    description: 'مختصون في الحلويات الشرقية والغربية مع تشكيلة واسعة من المالح.',
    capacityMin: 5,
    capacityMax: 50,
    minOrder: 80,
    deliveryFee: 15,
    heroImages: [
      DEMO_IMAGE_URI,
      DEMO_IMAGE_URI,
    ],
  },
  {
    id: 'p5',
    name: 'مزود خدمة تجريبي 5',
    logo: DEMO_IMAGE_URI,
    city: 'الرياض',
    country: 'السعودية',
    isVerified: true,
    rating: 4.8,
    cuisines: ['ذبائح', 'لحوم', 'مشاوي'],
    description: 'ذبائح طازجة ولحوم بالكيلو مع خدمة تجهيز للشواء والمناسبات.',
    capacityMin: 1,
    capacityMax: 200,
    minOrder: 150,
    deliveryFee: 25,
    heroImages: [
      DEMO_IMAGE_URI,
      DEMO_IMAGE_URI,
    ],
  },
];

export const PLACES: Place[] = [
  {
    id: 'pl1',
    name: 'مكان تجريبي 1',
    providerId: 'p2',
    category: 'venues',
    city: 'الرياض',
    capacityMin: 10,
    capacityMax: 20,
    rating: 4.5,
    reviewsCount: 124,
    distanceKm: 1.2,
    price: 80,
    area: 300,
    cuisines: ['قاعات'],
    description: 'لوريم إيبسوم دولور سيت أميت، كونسيكتيتور أديبيسيسينغ إيليت. سيدي دو إيوسمود تيمبور إنسيديديونت أوت لابوري إت دولوري ماغنا.',
    rules: 'يُمنع التدخين داخل المكان. الحجز مسبق ويُلزم بدفع عربون. يُرجى المحافظة على نظافة المكان وإبلاغنا عن أي ضرر.',
    images: [
      require('../../assets/showcase-illustration.png'),
      require('../../assets/showcase-illustration.png'),
      DEMO_IMAGE_URI,
    ],
    isVerified: true,
    availableToday: true,
    tags: ['حديقة مناسبات', 'استقبال'],
  },
  {
    id: 'pl2',
    name: 'مكان تجريبي 2',
    providerId: 'p1',
    category: 'buffet',
    city: 'الرياض',
    capacityMin: 10,
    capacityMax: 20,
    rating: 4.5,
    reviewsCount: 88,
    distanceKm: 0.8,
    price: 80,
    cuisines: ['إيطالي', 'شرقي'],
    description: 'بوفيهات احترافية بتشكيلات متنوعة.',
    images: [
      DEMO_IMAGE_URI,
      DEMO_IMAGE_URI,
    ],
    isVerified: true,
    availableToday: true,
    tags: ['بوفيه', 'عشاء'],
  },
  {
    id: 'pl3',
    name: 'مكان تجريبي 3',
    providerId: 'p3',
    category: 'food_truck',
    city: 'الرياض',
    capacityMin: 20,
    capacityMax: 80,
    rating: 4.3,
    reviewsCount: 56,
    distanceKm: 2.5,
    price: 600,
    cuisines: ['برغر', 'مشاوي'],
    description: 'تجربة فود تراك ممتعة مع قائمة متنوعة.',
    images: [
      DEMO_IMAGE_URI,
      DEMO_IMAGE_URI,
    ],
    availableToday: false,
    tags: ['فود ترك'],
  },
  {
    id: 'pl4',
    name: 'مكان تجريبي 4',
    providerId: 'p4',
    category: 'sweet_salty',
    city: 'الرياض',
    capacityMin: 5,
    capacityMax: 50,
    rating: 4.6,
    reviewsCount: 200,
    distanceKm: 1.0,
    price: 120,
    cuisines: ['حلويات', 'كنافة'],
    description: 'تشكيلة فاخرة من الحلويات الشرقية والغربية.',
    images: [
      DEMO_IMAGE_URI,
      DEMO_IMAGE_URI,
    ],
    availableToday: true,
    tags: ['حلويات', 'مالح'],
  },
  {
    id: 'pl5',
    name: 'مكان تجريبي 5',
    providerId: 'p5',
    category: 'sacrifices',
    city: 'الرياض',
    capacityMin: 10,
    capacityMax: 30,
    rating: 4.8,
    reviewsCount: 75,
    distanceKm: 3.1,
    price: 350,
    cuisines: ['لحوم'],
    description: 'بوكس لحم بالكيلو طازج ومجهز للشواء.',
    images: [
      require('../../assets/showcase-illustration.png'),
      DEMO_IMAGE_URI,
    ],
    availableToday: true,
    tags: ['ذبائح', 'لحوم'],
  },
  {
    id: 'pl6',
    name: 'مكان تجريبي 6',
    providerId: 'p2',
    category: 'venues',
    city: 'الرياض',
    capacityMin: 50,
    capacityMax: 500,
    rating: 4.8,
    reviewsCount: 210,
    distanceKm: 3.2,
    price: 250,
    area: 1200,
    cuisines: ['قاعات'],
    description: 'قاعة احترافية للمؤتمرات والمناسبات الكبرى بتجهيزات عالمية المستوى.',
    rules: 'لا يسمح بإدخال طعام من الخارج. يُشترط التنسيق المسبق مع إدارة القاعة.',
    images: [
      require('../../assets/showcase-illustration.png'),
      DEMO_IMAGE_URI,
    ],
    isVerified: true,
    availableToday: true,
    tags: ['مؤتمرات', 'مناسبات'],
  },
  {
    id: 'pl7',
    name: 'مكان تجريبي 7',
    providerId: 'p2',
    category: 'venues',
    city: 'الرياض',
    capacityMin: 15,
    capacityMax: 80,
    rating: 4.6,
    reviewsCount: 87,
    distanceKm: 2.1,
    price: 120,
    area: 600,
    cuisines: ['قاعات'],
    description: 'حديقة مناسبات خارجية فاخرة مع بيرغولا خشبية أنيقة وإضاءة مميزة.',
    rules: 'يُسمح بالحجز ليلاً حتى 12 منتصف الليل. الإضافات متاحة عند الطلب.',
    images: [
      require('../../assets/showcase-illustration.png'),
      require('../../assets/showcase-illustration.png'),
    ],
    isVerified: false,
    availableToday: true,
    tags: ['حديقة', 'استقبال'],
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod1',
    providerId: 'p1',
    title: 'بوكس لحم بالكيلو لوريم ايسوم',
    image: DEMO_IMAGE_URI,
    price: 80,
    rating: 4.5,
    reviewsCount: 12,
    capacity: 10,
    date: '01\\12',
    tab: 'حالي مميز',
  },
  {
    id: 'prod2',
    providerId: 'p1',
    title: 'باقة بوفيه 100 شخص لوريم ايسوم',
    image: DEMO_IMAGE_URI,
    price: 80,
    rating: 4.5,
    reviewsCount: 10,
    capacity: 10,
    date: '01\\12',
    preparationHours: 4,
    tab: 'أطباق و مقبلات',
  },
  {
    id: 'prod3',
    providerId: 'p1',
    title: 'باقة بوفيه 100 شخص لوريم ايسوم',
    image: DEMO_IMAGE_URI,
    price: 80,
    rating: 4.5,
    reviewsCount: 10,
    capacity: 10,
    date: '01\\12',
    preparationHours: 4,
    tab: 'كعكات عيد ميلاد',
  },
  {
    id: 'prod4',
    providerId: 'p1',
    title: 'مقبلات شرقية متنوعة',
    image: DEMO_IMAGE_URI,
    price: 60,
    rating: 4.6,
    reviewsCount: 22,
    capacity: 15,
    date: '01\\12',
    tab: 'أطباق و مقبلات',
  },
  {
    id: 'prod5',
    providerId: 'p2',
    title: 'باقة استقبال فاخرة',
    image: DEMO_IMAGE_URI,
    price: 1500,
    rating: 4.7,
    reviewsCount: 30,
    capacity: 50,
    tab: 'الباقات',
  },
  {
    id: 'prod6',
    providerId: 'p3',
    title: 'وجبة فود تراك متكاملة',
    image: DEMO_IMAGE_URI,
    price: 45,
    rating: 4.3,
    reviewsCount: 50,
    capacity: 1,
    tab: 'المنتجات',
  },
];

export interface Review {
  id: string;
  user: string;
  rating: number;
  date: string;
  text: string;
}

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    user: 'ضيف تجريبي 1',
    rating: 5,
    date: '5 جانفي 2025',
    text:
      'لوريم إيبسوم دولور سيت أميت، كونسيكتيتور أديبيسيسينغ إيليت. سيدي دو إيوسمود تيمبور إنسيديديونت أوت لابوري إت دولوري ماغنا أليكوا، أويت إنيم أد منيم فينيام.',
  },
  {
    id: 'r2',
    user: 'ضيف تجريبي 2',
    rating: 4,
    date: '20 ديسمبر 2024',
    text: 'تجربة رائعة، الخدمة كانت ممتازة وسريعة، أنصح بها بشدة.',
  },
  {
    id: 'r3',
    user: 'ضيف تجريبي 3',
    rating: 5,
    date: '12 ديسمبر 2024',
    text: 'بوفيه متنوع وجودة عالية، شكراً للفريق الرائع.',
  },
];

export interface FavoriteCollection {
  id: string;
  title: string;
  savedCount: number;
  coverImages: string[];
  subLabel?: string;
}

export const FAVORITES: FavoriteCollection[] = [
  {
    id: 'fav-recent',
    title: 'تم الاطلاع مؤخرا',
    savedCount: 6,
    subLabel: 'اليوم',
    coverImages: [
      DEMO_IMAGE_URI,
      DEMO_IMAGE_URI,
      DEMO_IMAGE_URI,
      DEMO_IMAGE_URI,
    ],
  },
  {
    id: 'fav-1',
    title: 'أماكن لحفلتي',
    savedCount: 3,
    coverImages: [DEMO_IMAGE_URI],
  },
  {
    id: 'fav-2',
    title: 'أطباق آسيوية',
    savedCount: 44,
    coverImages: [DEMO_IMAGE_URI],
  },
];

export const CUISINES_LIST = [
  'الكل', 'أرز', 'أسيوي', 'آيس كريم', 'أجنحة', 'أوروبي', 'أفريقي', 'إيراني', 'إيطالي',
  'باستا', 'باكستاني', 'برغر', 'بوريتو', 'بيتزا', 'تمر', 'تاكو', 'تركي', 'تونسي',
  'شاي', 'شاورما', 'شوكولاتة', 'صحي', 'صيني', 'عربي', 'عصائر', 'فلافل', 'فرنسي',
  'فطائر', 'فلبيني', 'قهوة', 'كباب', 'كريب', 'كنافة', 'كوري', 'كوكتيلات', 'كوكيز',
  'كوشير', 'لبناني', 'لفائف', 'مأكولات بحرية', 'مخبوزات', 'مشرقي (شرق أوسطي)',
  'مكسيكي', 'مندي', 'نودلز ورامن', 'هندي', 'هندي جنوبي', 'هندي شمالي',
  'هندي-صيني', 'هوت دوغ', 'وافل', 'ورق عنب', 'يمني',
];

export const SACRIFICE_TYPES = [
  'الكل', 'بوكسات جاهز للطهي', 'ذبيحة كاملة', 'لحوم بالكيلو', 'مجهز للشواء',
  'برغر طازج', 'لحم مفروم (كفته)', 'ستيك', 'شاورما لحم', 'أرجل', 'كبد', 'كرش', 'أمعاء',
];

export const EVENT_TYPES = [
  { id: 'nearby', label: 'الأقرب منك', icon: '🪁' },
  { id: 'family_dinner_1', label: 'عشاء عائلي', icon: '🍽' },
  { id: 'family_dinner_2', label: 'عشاء عائلي', icon: '🍽' },
  { id: 'family_dinner_3', label: 'عشاء عائلي', icon: '🍽' },
];

export const AI_SUGGESTIONS = [
  'ما الخيارات المناسبة لاستقبال الضيوف؟',
  'وش خيارات الطعام والضيافة المتوفرة؟',
  'وش الأماكن المناسبة للضيوف؟',
];

export const FAQ_ITEMS = [
  {
    q: 'ما هو تطبيق أعزم؟',
    a: 'أعزم هو تطبيق جوال يسهّل تنظيم المناسبات من خلال جمع جميع خدمات المناسبة في منصة واحدة، مع إمكانية التصفح، المقارنة، والحجز مباشرة.',
  },
  {
    q: 'هل أعزم تطبيق تخطيط مناسبات؟',
    a: 'لا، أعزم يركّز على التنفيذ الفعلي والحجز المباشر لخدمات المناسبة، وليس على التخطيط النظري.',
  },
  {
    q: 'ما نوع الخدمات المتوفّرة داخل التطبيق؟',
    a: 'يوفر التطبيق قاعات المناسبات، البوفيهات، فود تراك، الحلويات، الذبائح، ومقدمي الضيافة.',
  },
  {
    q: 'هل يمكن إتمام الحجز والدفع داخل التطبيق؟',
    a: 'نعم، يمكنك إتمام الحجز والدفع بالكامل داخل التطبيق بطريقة آمنة ومحمية.',
  },
  {
    q: 'هل أعزم مناسب لجميع أنواع المناسبات؟',
    a: 'نعم، التطبيق يخدم جميع أنواع المناسبات من أفراح وتخرجات وعزاءات ومناسبات رسمية وجلسات خاصة.',
  },
];
