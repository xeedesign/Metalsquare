export interface NavItem {
  label: string;
  path?: string;
  children?: { label: string; path: string }[];
}

export interface HeroSlide {
  id: string;
  heading: string;
  description: string;
  buttonText: string;
  buttonPath: string;
  image: string;
  alt: string;
  overlay: string;
}

export interface CounterItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  icon: 'clients' | 'sqft' | 'cabins' | 'years';
}

export interface ProductCard {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
  path: string;
  alt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface ArticleCard {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  path: string;
  alt: string;
  category: 'Case Study' | 'News';
}

export interface SeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
}

export const SITE_INFO = {
  brand: 'Metalsquare Portable Solutions',
  shortName: 'MetalSquare',
  domain: 'https://www.metalsquare.com',
  logoWhite: '/assets/images/Logo_white-1.png',
  logoBlack: '/assets/images/Logo_black-1.png',
  favicon: '/metalsquare-symbol.png',
  address: 'Plot no-8, Sector-1A Opp. DAKC, KoperKhairne, Navi Mumbai- 400 709',
  customerCareEmail: 'customercare@metalsquare.com',
  salesEmail: 'sales@metalsquare.com',
  tel: '022-27548477',
  telHref: 'tel:+912227548477',
  mob1: '+91 9699051700',
  mob1Href: 'tel:+919699051700',
  mob2: '+91 9870589663',
  mob2Href: 'https://wa.me/919870589663',
  whatsappHref: 'https://wa.me/919870589663',
  copyright: '© 2026 Metalsquare Portable Solutions',
  creditLabel: 'Website by XeeDesign',
  creditUrl: 'https://xeedesign.com/',
  tagline: 'A Company involved in manufacturing of portable cabins | porta cabin | site office | container cabins.',
  social: [
    { name: 'Facebook', url: 'https://www.facebook.com/MetalSquare/', key: 'facebook' as const },
    { name: 'Twitter', url: 'https://twitter.com/MetalSquare_', key: 'twitter' as const },
    { name: 'YouTube', url: 'https://www.youtube.com/channel/UC0Sg-nLumcC0JLvBeo8G0aA', key: 'youtube' as const },
    { name: 'Instagram', url: 'https://www.instagram.com/metal_square/', key: 'instagram' as const },
    { name: 'Houzz', url: 'https://www.houzz.in/pro/metalsquare-india/metalsquare-engineering', key: 'houzz' as const },
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  {
    label: 'About us',
    path: '/about-us/',
    children: [
      { label: 'Our Associate Partners', path: '/our-associate-partners/' },
      { label: 'Our Team', path: '/our-team/' },
      { label: 'News & Media', path: '/news-media/' },
    ],
  },
  {
    label: 'Products',
    children: [
      { label: 'Portable Cabins', path: '/portable-cabins/' },
      { label: 'Container Cabins', path: '/container-cabins/' },
      { label: 'E-House / Containerised Substations', path: '/e-house-containerised-substations/' },
      { label: 'Prefab Bungalows', path: '/prefab-bungalows/' },
      { label: 'Onshore and Offshore Accommodation units', path: '/onshore-and-offshore-accommodation-units/' },
    ],
  },
  { label: 'Case Studies', path: '/case-studies/' },
  { label: 'Tech-Spec', path: '/tech-spec/' },
  { label: 'Gallery', path: '/gallery/' },
  { label: 'Contact Us', path: '/contact-us/' },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: '0d01735',
    heading: 'WELCOME TO THE',
    description: 'WORLD OF PORTABLE CABINS',
    buttonText: 'About Us',
    buttonPath: '/portable-cabins/',
    image: '/assets/images/banner2.jpg',
    alt: 'MetalSquare portable cabins and modular site office structures',
    overlay: 'rgba(0, 0, 0, 0.36)',
  },
  {
    id: '9a018bf',
    heading: "WITH IT'S STATE-OF-ART MANUFACTURING FACILITY",
    description: "METALSQUARE IS INDIA'S LARGEST PREFAB OFFICE & HOME MANUFACTURER.",
    buttonText: 'About Us',
    buttonPath: '/prefab-bungalows/',
    image: '/assets/images/banner3.jpg',
    alt: 'MetalSquare prefabricated office and home manufacturing facility',
    overlay: 'rgba(0, 0, 0, 0.36)',
  },
  {
    id: 'fc10b1d',
    heading: 'MetalSquare - India’s most',
    description: 'trusted Prefab Manufacturer',
    buttonText: 'About Us',
    buttonPath: '/prefab-bungalows/',
    image: '/assets/images/banner4.jpg',
    alt: 'Trusted prefab manufacturer in India - MetalSquare',
    overlay: 'rgba(0, 0, 0, 0.36)',
  },
  {
    id: 'c05ad60',
    heading: 'METALSQUARE PORTABLE CABINS ARE',
    description: 'ECO-FRIENDLY. ECONOMICAL. SUSTAINABLE.',
    buttonText: 'Read More',
    buttonPath: '/sustainability/',
    image: '/assets/images/banner5-1.jpg',
    alt: 'Eco-friendly, economical and sustainable portable cabins by MetalSquare',
    overlay: 'rgba(0, 0, 0, 0.36)',
  },
  {
    id: '2234d01',
    heading: '10 YEARS OF',
    description: 'CUSTOMER SATISFACTION',
    buttonText: 'About Us',
    buttonPath: '/our-associate-partners/',
    image: '/assets/images/banner6.jpg',
    alt: '10 years of customer satisfaction at MetalSquare',
    overlay: 'rgba(0, 0, 0, 0.36)',
  },
  {
    id: '7a02fe0',
    heading: 'Think Portable. Think MetalSquare',
    description: 'Portable Solutions for every industry',
    buttonText: 'Read More',
    buttonPath: '/portable-cabins/',
    image: '/assets/images/banner7.jpg',
    alt: 'Portable cabin solutions for every industry by MetalSquare',
    overlay: 'rgba(0, 0, 0, 0.44)',
  },
];

export const SHOWCASE_SLIDES: HeroSlide[] = [
  {
    id: '5e7ebc2',
    heading: 'WE MANUFACTURE Container Homes',
    description: 'MetalSquare is a leader in Shipping Container customisation in India.',
    buttonText: 'View More',
    buttonPath: '/container-cabins/',
    image: '/assets/images/home_banner2A.jpg',
    alt: 'Shipping container homes manufactured by MetalSquare',
    overlay: 'rgba(6, 22, 58, 0.48)',
  },
  {
    id: 'af4d77b',
    heading: 'WE MANUFACTURE Portable Schools & Classroom',
    description: 'Our portable classroom and schools can be delivered at remotest of locations.',
    buttonText: 'View More',
    buttonPath: '/portable-cabins/',
    image: '/assets/images/home_banner2E.jpg',
    alt: 'Portable schools and classroom units by MetalSquare',
    overlay: 'rgba(6, 22, 58, 0.48)',
  },
  {
    id: 'a2c51fc',
    heading: 'WE MANUFACTURE Site Office',
    description: 'MetalSquare provides turn key portable office solutions and manufactures all types of Portable Site Offices.',
    buttonText: 'View More',
    buttonPath: '/portable-cabins/',
    image: '/assets/images/home_banner2B.jpg',
    alt: 'Turnkey portable site office by MetalSquare',
    overlay: 'rgba(6, 22, 58, 0.48)',
  },
  {
    id: '4215877',
    heading: 'WE MANUFACTURE Portable Office Cabins',
    description: 'MetalSquare is India’s leading Portable cabin manufacturer.',
    buttonText: 'View More',
    buttonPath: '/portable-cabins/',
    image: '/assets/images/home_banner2D.jpg',
    alt: 'Portable office cabins manufactured by MetalSquare',
    overlay: 'rgba(6, 22, 58, 0.48)',
  },
  {
    id: '45535c6',
    heading: 'WE MANUFACTURE Portable Resorts & Hotel',
    description: 'Portable Cabin Solutions offered by MetalSquare.',
    buttonText: 'View More',
    buttonPath: '/portable-cabin-container-type-resort/',
    image: '/assets/images/home_banner2C.jpg',
    alt: 'Portable resorts and hotel cabins by MetalSquare',
    overlay: 'rgba(6, 22, 58, 0.48)',
  },
];

export const COUNTERS: CounterItem[] = [
  { id: 'clients', value: 500, suffix: '+', label: 'Satisfied Clients', icon: 'clients' },
  { id: 'sqft', value: 100000, suffix: '+', label: 'Sqft - Prefab Structures Built', icon: 'sqft' },
  { id: 'cabins', value: 1000, suffix: '+', label: 'Cabins Delivered', icon: 'cabins' },
  { id: 'years', value: 12, suffix: '+', label: 'Years of Customer Satisfaction', icon: 'years' },
];

export const PRODUCT_CARDS: ProductCard[] = [
  {
    id: 'portable-cabins',
    title: 'Portable Cabins',
    description:
      'MetalSquare is India’s leading Portable cabin manufacturer. Portable Cabins or Porta cabin is an affordable alternative to traditional buildings, and of course, they offer a flexible solution where accommodation is required for an uncertain period of time.',
    image: '/assets/images/Home_portablecabins-1.jpg',
    icon: '/assets/images/4-2-1.png',
    path: '/portable-cabins/',
    alt: 'Portable Cabins by MetalSquare',
  },
  {
    id: 'container-cabins',
    title: 'Container Cabins',
    description:
      'MetalSquare is a leader in Shipping Container customization in India. Containers are in many ways an ideal building material because they are strong, durable, stackable, cuttable, movable, modular, plentiful and relatively economical.',
    image: '/assets/images/Home_containercabins.jpg',
    icon: '/assets/images/4-3.png',
    path: '/container-cabins/',
    alt: 'Container Cabins by MetalSquare',
  },
  {
    id: 'e-house',
    title: 'E House / Containerised Substations',
    description:
      'MetalSquare is a leader in India in manufacturing of E-House or Containerised substations. E-Houses are factory made customised modular structures used as power substations. MetalSquare E-Houses are time efficient and cost effective power supply solution and hence are the best alternative to traditional substations',
    image: '/assets/images/Home_ehouse-2.jpg',
    icon: '/assets/images/4-4.png',
    path: '/e-house-containerised-substations/',
    alt: 'E House and Containerised Substations by MetalSquare',
  },
  {
    id: 'prefab-bungalows',
    title: 'Prefab Bungalows',
    description:
      'MetalSquare specializes in the manufacturing of prefabricated bungalows, weekend homes, and container homes. Prefab homes or bungalows are manufactured in the factory and are installed at the client site.',
    image: '/assets/images/Home_Bungalows.jpg',
    icon: '/assets/images/4-5.png',
    path: '/prefab-bungalows/',
    alt: 'Prefab Bungalows and weekend homes by MetalSquare',
  },
];

export const DREAM_BIG_POINTS = [
  'Since its inception and till date - MetalSquare has a 100% success rate.',
  'Big or Small we have delivered every project on time and to customers satisfaction.',
  'Self Owned Manufacturing Facility.',
  'Reputation in Market & Credit Worthiness amongst Vendors.',
  'Professional Work Environment.',
];

export const FEATURE_BOXES = [
  {
    id: 'craftsmanship',
    title: 'QUALIFIED CRAFTSMANSHIP',
    description:
      'We have a team of Experienced & Expert Technicians to ensure highest quality Containers & Cabins delivered to you.',
    icon: 'craft' as const,
  },
  {
    id: 'finishing',
    title: 'BEST FINISHING',
    description: 'We work with high-quality materials, to ensure a high standard finish in all projects.',
    icon: 'finish' as const,
  },
  {
    id: 'service',
    title: 'AFTER SALES SERVICE',
    description:
      'We perform full maintenance services on our projects and provide haste free after sales service to our customers',
    icon: 'service' as const,
  },
];

export const CASE_STUDIES: ArticleCard[] = [
  {
    id: 'resort',
    title: 'Portable Cabin Container Type Resort',
    excerpt: 'Company Name : Lora Cottages',
    image: '/assets/images/metalsquare_shipping_container_resort.jpg',
    path: '/portable-cabin-container-type-resort/',
    alt: 'Portable Cabin Container Type Resort built by MetalSquare for Lora Cottages',
    category: 'Case Study',
  },
  {
    id: 'cinema',
    title: 'Portable Shipping Container Cinema Hall',
    excerpt: 'Company Name : Trikaal Theatres',
    image: '/assets/images/india-1st-shipping-container-theater-metalsquare-1024x543-1.jpg',
    path: '/portable-shipping-container-cinema-hall/',
    alt: 'India 1st shipping container theatre built by MetalSquare for Trikaal Theatres',
    category: 'Case Study',
  },
  {
    id: 'toilets',
    title: 'Portable Community Toilets',
    excerpt: 'Company Name : Brihan Mumbai',
    image: '/assets/images/frp-portable-toilet-cabins-pune.jpg',
    path: '/portable-community-toilets/',
    alt: 'Portable Community Toilets manufactured by MetalSquare for Brihan Mumbai',
    category: 'Case Study',
  },
];

export const NEWS_ARTICLES: ArticleCard[] = [
  {
    id: 'container-homes',
    title: 'Container Homes by MetalSquare',
    excerpt: 'MetalSquare Container Homes have been designed with both the environment and your comfort in',
    image: '/assets/images/farmhouse-manufacturer-metalsquare-1.jpg',
    path: '/container-homes-by-metalsquare/',
    alt: 'Container Homes and farmhouse manufacturer MetalSquare',
    category: 'News',
  },
  {
    id: 'mumbai-goa',
    title: 'Quality Portable cabin, site office, porta cabin in Mumbai and Goa',
    excerpt: 'Concrete structures have given way to MetalSquare’s Portable Cabins. Portable cabin : MetalSquare Portable',
    image: '/assets/images/hotel-used-shipping-container-840x558-1.jpg',
    path: '/quality-portable-cabin-site-office-porta-cabin-in-mumbai-and-goa/',
    alt: 'Quality portable cabin, site office and porta cabin in Mumbai and Goa',
    category: 'News',
  },
  {
    id: 'leader',
    title:
      'MetalSquare India is a leader in manufacturing of site offices, e-house, shipping container, security cabins, and portable toilets',
    excerpt: 'MetalSquare India’s Best Prefab Manufacturer Our cabins are available for rapid delivery to your site',
    image: '/assets/images/shipping-container-malls-manufacturer-mumbai.jpg',
    path: '/metalsquare-india-is-a-leader-in-manufacturing-of-site-offices-e-house-shipping-container-security-cabins-and-portable-toilets/',
    alt: 'Shipping container malls and modular cabins manufacturer in Mumbai - MetalSquare',
    category: 'News',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      '"Being a pan India construction company IndiaBulls has project across India and for every project we require site offices and other portable cabins. We have been buying cabins from MetalSquare for past 6 years and are highly satisfied with their quality, on-time delivery and after sales service."',
    name: 'Sameer Kamble',
    role: 'Asst. Manager – Purchase',
    company: 'Indiabulls Real Estate Ltd.',
  },
  {
    id: 't2',
    quote:
      '“We have been procuring Site Offices, Portable Toilets and Accommodation Units from MetalSquare for past 7 years. They’re continually working on improvements to their fabrication equipment, their facility, and their quality control production process. I’d recommend them for all their Prefab structures.”',
    name: 'Gireesh Kulkarni',
    role: 'Asst. Manager – SCM & Planning',
    company: 'Kenersys',
  },
  {
    id: 't3',
    quote:
      '“MetalSquare is one of our preferred porta cabin supplier, with quality and timeliness as good as anyone – and better than most. We have procured portable cabin from MetalSquare for our various sites in Gujarat and Andhra Pradesh."',
    name: 'Suzlon',
    role: '',
    company: '',
  },
  {
    id: 't4',
    quote:
      '“With MetalSquare, your project is in good hands. Their workmanship, quality, and attention to detail mean things are going to fit the way they’re supposed to. And their customer service, communication, and solutions-oriented attitude means life is a whole lot easier for everyone on the job site.”',
    name: 'Keyur Patel',
    role: 'Deputy Manager – Procurement',
    company: 'Essar Power Gujarat Limited',
  },
  {
    id: 't5',
    quote:
      '“We have procured portable cabins from MetalSquare at various locations. MetalSquare has provided consistent, quality Portable Cabins and other onsite accommodation cabins. Their combination of experienced staff and a capable fabrication facility makes them a resource we can depend upon.',
    name: 'Shubhagani G',
    role: 'Manager(E&M)',
    company: 'GVK Mumbai International Airport',
  },
];

// Exact client logo filenames in the exact order recovered from archived homepage HTML
export const CLIENT_LOGOS = [
  '3.jpg', '2.jpg', '1.jpg', '10.jpg', '9.jpg', '8.jpg', '7.jpg', '6.jpg', '5-1.jpg', '4-1.jpg',
  '37.jpg', '36.jpg', '35.jpg', '34.jpg', '31.jpg', '30.jpg', '29.jpg', '22.jpg', '21.jpg',
  '20.jpg', '19.jpg', '18.jpg', '17.jpg', '16.jpg', '14.jpg', '13.jpg', '12.jpg', '11.jpg', '4.jpg',
].map((f, i) => ({
  src: `/assets/images/${f}`,
  alt: `MetalSquare client logo ${i + 1}`,
}));

export const GALLERY_IMAGES = [
  { src: '/assets/images/banner2.jpg', title: 'Portable Cabins Showcase' },
  { src: '/assets/images/banner3.jpg', title: 'Prefab Office & Home Manufacturing' },
  { src: '/assets/images/banner4.jpg', title: 'Prefab Structures' },
  { src: '/assets/images/banner5-1.jpg', title: 'Eco-Friendly Portable Cabins' },
  { src: '/assets/images/banner6.jpg', title: 'Modular Building Solutions' },
  { src: '/assets/images/banner7.jpg', title: 'Industrial Portable Solutions' },
  { src: '/assets/images/Home_portablecabins-1.jpg', title: 'Portable Cabins' },
  { src: '/assets/images/Home_containercabins.jpg', title: 'Container Cabins' },
  { src: '/assets/images/Home_ehouse-2.jpg', title: 'E-House / Containerised Substations' },
  { src: '/assets/images/Home_Bungalows.jpg', title: 'Prefab Bungalows' },
  { src: '/assets/images/home_banner2A.jpg', title: 'Container Homes' },
  { src: '/assets/images/home_banner2B.jpg', title: 'Site Office' },
  { src: '/assets/images/home_banner2C.jpg', title: 'Portable Resorts & Hotel' },
  { src: '/assets/images/home_banner2D.jpg', title: 'Portable Office Cabins' },
  { src: '/assets/images/home_banner2E.jpg', title: 'Portable Schools & Classroom' },
  { src: '/assets/images/metalsquare_shipping_container_resort.jpg', title: 'Portable Cabin Container Type Resort' },
  { src: '/assets/images/india-1st-shipping-container-theater-metalsquare-1024x543-1.jpg', title: 'Portable Shipping Container Cinema Hall' },
  { src: '/assets/images/frp-portable-toilet-cabins-pune.jpg', title: 'Portable Community Toilets' },
  { src: '/assets/images/farmhouse-manufacturer-metalsquare-1.jpg', title: 'Container Homes by MetalSquare' },
  { src: '/assets/images/hotel-used-shipping-container-840x558-1.jpg', title: 'Portable Cabin & Site Office' },
  { src: '/assets/images/shipping-container-malls-manufacturer-mumbai.jpg', title: 'Shipping Container Malls & Commercial Units' },
];

export const PAGE_SEO: Record<string, SeoMeta> = {
  '/': {
    title: 'Home - MetalSquare is India’s leading portable cabin, porta cabin, e-house cabin manufacturer',
    description:
      'MetalSquare is India’s leading portable cabin, e-house, container cabin, porta cabin, siteoffice and prefab structure manufacturer and supplier.',
    canonicalPath: '/',
    ogImage: '/assets/images/Home_portablecabins-1.jpg',
  },
  '/about-us/': {
    title: 'About Us - MetalSquare Portable Solutions',
    description:
      'Learn about MetalSquare, a Navi Mumbai manufacturer of portable cabins, container cabins, E-Houses, prefab bungalows, and offshore accommodation units.',
    canonicalPath: '/about-us/',
    ogImage: '/assets/images/home_section-420x473-2.png',
  },
  '/our-associate-partners/': {
    title: 'Our Associate Partners - MetalSquare',
    description:
      'Explore MetalSquare’s 10+ years of customer satisfaction and associate partnerships across construction, power, oil & gas, and infrastructure sectors.',
    canonicalPath: '/our-associate-partners/',
    ogImage: '/assets/images/banner6.jpg',
  },
  '/our-team/': {
    title: 'Our Team - MetalSquare',
    description:
      'Meet the spirit of teamwork behind MetalSquare’s experienced technicians, engineering team, and manufacturing operations in Navi Mumbai.',
    canonicalPath: '/our-team/',
    ogImage: '/assets/images/banner3.jpg',
  },
  '/news-media/': {
    title: 'News & Media - MetalSquare',
    description: 'News, features, and project updates from MetalSquare Portable Solutions.',
    canonicalPath: '/news-media/',
    ogImage: '/assets/images/farmhouse-manufacturer-metalsquare-1.jpg',
  },
  '/portable-cabins/': {
    title: 'Portable Cabins - MetalSquare',
    description:
      'Weatherproof, customizable portable cabins and porta cabins for site offices, bunk houses, security cabins, training rooms, and portable toilets.',
    canonicalPath: '/portable-cabins/',
    ogImage: '/assets/images/Home_portablecabins-1.jpg',
  },
  '/container-cabins/': {
    title: 'Container Cabins - MetalSquare',
    description:
      'Modified 20ft and 40ft shipping containers converted into durable container offices, homes, cafes, retail shops, and hotels by MetalSquare.',
    canonicalPath: '/container-cabins/',
    ogImage: '/assets/images/Home_containercabins.jpg',
  },
  '/e-house-containerised-substations/': {
    title: 'E-House / Containerised Substations - MetalSquare',
    description:
      'Factory-made customised modular E-Houses and containerised power substations pre-fitted with electrical equipment, HVAC, and fire detection.',
    canonicalPath: '/e-house-containerised-substations/',
    ogImage: '/assets/images/Home_ehouse-2.jpg',
  },
  '/prefab-bungalows/': {
    title: 'Prefab Bungalows - MetalSquare',
    description:
      'Prefabricated bungalows, weekend homes, and container residences manufactured at MetalSquare’s factory and installed rapidly at your site.',
    canonicalPath: '/prefab-bungalows/',
    ogImage: '/assets/images/Home_Bungalows.jpg',
  },
  '/onshore-and-offshore-accommodation-units/': {
    title: 'Onshore and Offshore Accommodation Units - MetalSquare',
    description:
      'Lift-and-shift accommodation units, dining halls, analyzer shelters, and modular quarters built for oil, gas, petrochemical, and rig industries.',
    canonicalPath: '/onshore-and-offshore-accommodation-units/',
    ogImage: '/assets/images/banner7.jpg',
  },
  '/case-studies/': {
    title: 'Case Studies - MetalSquare',
    description:
      'Completed MetalSquare projects including portable container resorts, cinema halls, community toilets, and accommodation camps across India.',
    canonicalPath: '/case-studies/',
    ogImage: '/assets/images/metalsquare_shipping_container_resort.jpg',
  },
  '/tech-spec/': {
    title: 'Tech-Spec - MetalSquare Technical Specifications',
    description:
      'Standard structural framing, wall and roof panels, Rockwool/Glasswool insulation, flooring, and electrical specifications for MetalSquare cabins.',
    canonicalPath: '/tech-spec/',
    ogImage: '/assets/images/banner2.jpg',
  },
  '/gallery/': {
    title: 'Gallery - MetalSquare',
    description:
      'View photos of MetalSquare portable cabins, container cabins, E-Houses, prefab bungalows, resorts, theatres, and site offices.',
    canonicalPath: '/gallery/',
    ogImage: '/assets/images/Home_portablecabins-1.jpg',
  },
  '/contact-us/': {
    title: 'Contact Us - MetalSquare',
    description:
      'Contact MetalSquare Portable Solutions at Navi Mumbai headquarters. Tel: 022-27548477, Mob: +91 9699051700 / +91 9870589663, Email: sales@metalsquare.com.',
    canonicalPath: '/contact-us/',
    ogImage: '/assets/images/Logo_black-1.png',
  },
  '/sustainability/': {
    title: 'Sustainability Goals - MetalSquare',
    description:
      'MetalSquare promotes eco-friendly construction through shipping container upcycling, steel recycling, and energy conservation.',
    canonicalPath: '/sustainability/',
    ogImage: '/assets/images/pic5.jpg',
  },
  '/portable-cabin-container-type-resort/': {
    title: 'Portable Cabin Container Type Resort - MetalSquare Case Study',
    description:
      'Eco-friendly 12-room portable resort with restaurant/kitchen installed near Nagaon Beach in Alibaug for Iora Cottages / Lora Cottages.',
    canonicalPath: '/portable-cabin-container-type-resort/',
    ogImage: '/assets/images/metalsquare_shipping_container_resort.jpg',
  },
  '/portable-shipping-container-cinema-hall/': {
    title: 'Portable Shipping Container Cinema Hall - MetalSquare Case Study',
    description:
      'Modular shipping container cinema hall built for Trikaal Theatres & Reality India, Devgad by MetalSquare.',
    canonicalPath: '/portable-shipping-container-cinema-hall/',
    ogImage: '/assets/images/india-1st-shipping-container-theater-metalsquare-1024x543-1.jpg',
  },
  '/portable-community-toilets/': {
    title: 'Portable Community Toilets - MetalSquare Case Study',
    description:
      'Turnkey portable community toilet blocks manufactured for Brihan Mumbai Municipal Corporation (BMC) by MetalSquare.',
    canonicalPath: '/portable-community-toilets/',
    ogImage: '/assets/images/frp-portable-toilet-cabins-pune.jpg',
  },
  '/container-homes-by-metalsquare/': {
    title: 'Container Homes by MetalSquare',
    description:
      'MetalSquare Container Homes designed with both the environment and comfort in mind using refurbished shipping containers.',
    canonicalPath: '/container-homes-by-metalsquare/',
    ogImage: '/assets/images/farmhouse-manufacturer-metalsquare-1.jpg',
  },
  '/quality-portable-cabin-site-office-porta-cabin-in-mumbai-and-goa/': {
    title: 'Quality Portable cabin, site office, porta cabin in Mumbai and Goa - MetalSquare',
    description:
      'Concrete structures have given way to MetalSquare’s durable, weatherproof portable cabins and site offices across Mumbai and Goa.',
    canonicalPath: '/quality-portable-cabin-site-office-porta-cabin-in-mumbai-and-goa/',
    ogImage: '/assets/images/hotel-used-shipping-container-840x558-1.jpg',
  },
  '/metalsquare-india-is-a-leader-in-manufacturing-of-site-offices-e-house-shipping-container-security-cabins-and-portable-toilets/': {
    title:
      'MetalSquare India is a leader in manufacturing of site offices, e-house, shipping container, security cabins, and portable toilets',
    description:
      'MetalSquare India’s Best Prefab Manufacturer — cabins available for rapid delivery to your site.',
    canonicalPath:
      '/metalsquare-india-is-a-leader-in-manufacturing-of-site-offices-e-house-shipping-container-security-cabins-and-portable-toilets/',
    ogImage: '/assets/images/shipping-container-malls-manufacturer-mumbai.jpg',
  },
};
