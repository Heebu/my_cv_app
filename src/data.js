// All site content lives here. Edit this file to update the portfolio.

export const PROFILE = {
  name: 'Idris Adedeji',
  handle: 'Heebu',
  role: 'Software Engineer',
  location: 'Lagos, Nigeria',
  timezone: 'GMT+1',
  email: 'idrisadedejiayobami@gmail.com',
  whatsapp: '2348112006431',
  whatsappDisplay: '+234 811 200 6431',
  github: 'https://github.com/Heebu',
  linkedin: 'https://www.linkedin.com/in/idris-adedeji-heebu-prime/',
  x: 'https://x.com/Heebu_Prime',
};

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'store', label: 'Store' },
  { id: 'arcade', label: 'Arcade' },
  { id: 'contact', label: 'Contact' },
];

export const TICKER = [
  'building ReadMore: Flutter + Flart + Dart Frog, one language end to end',
  'shipping flartdart v2: virtual-DOM diffing for Dart on the web',
  'open to senior engineering and contract roles',
  'shipped Rexell: campus marketplace with a Gemini assistant',
];

export const STATS = [
  { value: '4+', label: 'Years shipping production software' },
  { value: '15+', label: 'Apps live on stores and the web' },
  { value: '40+', label: 'Public repositories on GitHub' },
  { value: '10K+', label: 'Downloads on Jami alone' },
];

export const PRINCIPLES = [
  {
    icon: 'layers',
    title: 'Architecture first',
    text: 'Clean boundaries, typed models and state that is easy to reason about: BLoC, Riverpod or Stacked, chosen per problem.',
  },
  {
    icon: 'zap',
    title: 'Performance is a feature',
    text: 'Smooth 60/120 fps UIs, small bundles and apps that stay fast on modest phones and patchy networks.',
  },
  {
    icon: 'server',
    title: 'Full-stack by default',
    text: 'Clients, APIs and data together: Flutter and React on the front, Dart Frog, Node and Firebase behind them.',
  },
  {
    icon: 'target',
    title: 'Product over output',
    text: 'I start from the user and the business goal, then pick the simplest system that gets there and keeps working.',
  },
];

/* Featured engineering work ------------------------------------------------ */
export const FEATURED = [
  {
    id: 'flart',
    size: 'wide',
    kind: 'Framework · Open source',
    title: 'flart',
    text: 'A Flutter-style UI framework for the web, written in pure Dart. Declarative widgets, a virtual DOM with diffing and zero external dependencies, published on pub.dev as flartdart.',
    visual: 'code',
    tags: ['Dart', 'Virtual DOM', 'Framework design', 'pub.dev'],
    links: [
      { label: 'pub.dev', href: 'https://pub.dev/packages/flartdart' },
      { label: 'Source', href: 'https://github.com/Heebu/flart' },
    ],
  },
  {
    id: 'nearlink',
    size: 'narrow',
    kind: 'Networking',
    title: 'NearLinkChat',
    text: 'Chat and voice calls between phones on the same Wi-Fi, with no internet at all. Peers find each other with UDP broadcast discovery.',
    visual: 'mesh',
    tags: ['Flutter', 'UDP', 'LAN', 'Offline-first'],
    links: [{ label: 'Source', href: 'https://github.com/Heebu/NearLinkChat' }],
  },
  {
    id: 'readmore',
    size: 'half',
    kind: 'Full-stack platform',
    title: 'ReadMore',
    text: 'A news aggregation platform written entirely in Dart: a Flutter mobile app, a web client built on flart and a Dart Frog API, sharing one models package.',
    visual: 'layers',
    layers: [
      ['Mobile app', 'Flutter'],
      ['Web client', 'flart'],
      ['API', 'Dart Frog'],
      ['Shared models', 'news_models'],
    ],
    tags: ['Monorepo', 'Dart Frog', 'Flutter', 'flart'],
    links: [{ label: 'Source', href: 'https://github.com/Heebu/ReadMore' }],
  },
  {
    id: 'rexell',
    size: 'half',
    kind: 'Mobile · AI',
    title: 'Rexell',
    text: 'A campus marketplace where students buy and sell used goods, chat in real time and ask a built-in Gemini assistant, alongside news, scholarships and job listings.',
    visual: 'layers',
    layers: [
      ['Marketplace + chat', 'Firebase'],
      ['AI assistant', 'Gemini'],
      ['Feeds', 'News · Jobs · Scholarships'],
    ],
    tags: ['Flutter', 'Firebase', 'Gemini AI', 'Real-time'],
    links: [{ label: 'Source', href: 'https://github.com/Heebu/funnab_rexell' }],
  },
];

/* Client and product work -------------------------------------------------- */
export const PRODUCT_FILTERS = ['All', 'Fintech', 'Commerce', 'Community', 'Web'];

export const PRODUCTS = [
  {
    title: 'Jami: Thrive Locally',
    kind: 'Community app',
    category: 'Community',
    badge: '10K+ downloads',
    text: 'Helps newcomers and diaspora communities in the UK settle in: verified jobs, visa guidance, housing, local businesses and events, with smart recommendations.',
    tags: ['Flutter', 'Riverpod', 'Firebase', 'Google Maps'],
    image: '/image.png',
    link: 'https://play.google.com/store/apps/details?id=com.nextbud.app',
    linkLabel: 'Google Play',
  },
  {
    title: 'Motobills',
    kind: 'Fintech · Sujimoto Group',
    category: 'Fintech',
    badge: 'Live',
    text: 'Bill payments for Nigeria: airtime, data, electricity and TV subscriptions, with cashback and discount logic and retry queues for failed transactions.',
    tags: ['Flutter', 'Payments', 'Biometrics'],
    image: '/image copy.png',
    link: 'https://play.google.com/store/apps/details?id=com.motobills.app',
    linkLabel: 'Google Play',
  },
  {
    title: 'Vouch Express',
    kind: 'Fintech wallet',
    category: 'Fintech',
    badge: 'Testing',
    text: 'A wallet for emerging markets: send and receive money, guarantee credit for people you trust and get paid safely when selling on credit.',
    tags: ['Flutter', 'Stacked', 'Dio', 'Firebase'],
    image: '/vouch.png',
    link: 'https://usevouchpay.com/',
    linkLabel: 'Website',
  },
  {
    title: 'MotoLend',
    kind: 'Fintech · Micro-loans',
    category: 'Fintech',
    badge: '100+ downloads',
    text: 'Quick, paperless micro-loans paid straight to a user’s bank account, with biometric sign-in.',
    tags: ['Flutter', 'REST', 'Biometrics'],
    image: '/motolend.png',
    whiteLogo: true, // gets a dark tile in the light theme
    link: null,
  },
  {
    title: 'Zella Marketplace',
    kind: 'Multi-vendor commerce',
    category: 'Commerce',
    badge: 'Live',
    text: 'A customer app and a vendor app for a multi-merchant marketplace: catalogue, checkout, order tracking and merchant tools.',
    tags: ['Flutter', 'BLoC', 'Firebase', 'Hive'],
    image:
      'https://play-lh.googleusercontent.com/3RuaQfTeXhu5fZAzEoATnZApbIFl_EBJFoz3xF9xYiyRHrobo6F7TezIFcXa1wShRkDG0Y9D8gdROR3nxaYewg=w240-h480-rw',
    contain: true,
    link: 'https://play.google.com/store/apps/details?id=com.zella.ng',
    linkLabel: 'Google Play',
  },
  {
    title: 'Plenti',
    kind: 'Grocery delivery',
    category: 'Commerce',
    badge: 'Live',
    text: 'Online shopping and delivery for groceries, household essentials and lifestyle items.',
    tags: ['Flutter', 'Provider', 'Firebase'],
    image: '/plenti.png',
    whiteLogo: true, // gets a dark tile in the light theme
    link: 'https://play.google.com/store/apps/details?id=com.plentie.ng.app',
    linkLabel: 'Google Play',
  },
  {
    title: 'BootIQ',
    kind: 'Fashion commerce',
    category: 'Commerce',
    badge: 'Live',
    text: 'Fashion and footwear shopping with global brands, package tracking and inventory locks that stop overselling during product drops.',
    tags: ['Flutter', 'Node.js', 'MongoDB', 'JWT'],
    image:
      'https://play-lh.googleusercontent.com/EylVqq-InbAuzt4JLJywNb3svWpjcM_NAet5RHcQ4BeFR2vQjL7c7T9qGBXoXj-X_A=w240-h480-rw',
    contain: true,
    link: 'https://play.google.com/store/apps/details?id=com.bootiq.user',
    linkLabel: 'Google Play',
  },
  {
    title: 'QuikFood',
    kind: 'Food delivery · 2 apps',
    category: 'Commerce',
    badge: 'Live',
    text: 'A two-sided food platform: customers order and pay with Paystack, and restaurants register their kitchens and manage orders in a companion app.',
    tags: ['Flutter', 'Stacked', 'Firebase', 'Paystack'],
    image:
      'https://play-lh.googleusercontent.com/Ywo7jS0_h_kp_bdDrJRdJLPzzKLTbDc2-qgJ1CvKDf2adi0KF-8RQbWH6zRGeMfjsbY=w240-h480-rw',
    contain: true,
    link: 'https://play.google.com/store/apps/details?id=com.quikfood.quik_food',
    linkLabel: 'Google Play',
  },
  {
    title: 'Darvinks',
    kind: 'Operations · Mobile, desktop, web',
    category: 'Commerce',
    badge: 'Testing',
    text: 'Store management for a healthcare retailer: staff roles at every level, face verification, location check-ins and reports, with a desktop admin app.',
    tags: ['Flutter', 'Desktop', 'Stacked', 'Charts'],
    image: '/darvinks.png',
    link: 'https://www.darvinkshealthcare.com/',
    linkLabel: 'Website',
  },
  {
    title: 'IntelRegion',
    kind: 'Media platform',
    category: 'Web',
    badge: 'High traffic',
    text: 'A technology and entertainment news site built for speed, with edge caching, CDN delivery and SEO tuning.',
    tags: ['React', 'JAMstack', 'SEO', 'Edge caching'],
    image: '/image copy 2.png',
    link: 'https://www.intelregion.com',
    linkLabel: 'Visit site',
  },
  {
    title: 'AySmith Foundation',
    kind: 'Non-profit website',
    category: 'Web',
    badge: 'Live',
    text: 'A website for a rural-care non-profit, presenting its mission, programmes and ways to support.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: null,
    link: 'https://aysmith-foundation.vercel.app',
    linkLabel: 'Visit site',
  },
];

/* More from GitHub ---------------------------------------------------------- */
export const REPOS = [
  { name: 'undergraduate-api', text: 'Open REST API of Nigerian institutions, with filters by country, state and type.', tech: 'Dart Frog', repo: 'undergraduate-api-main' },
  { name: 'prime_player', text: 'Video and music player with gestures: double-tap seek, hold for 2×, swipe for volume and brightness.', tech: 'Flutter', repo: 'prime_player' },
  { name: 'Dreap', text: 'Dating app with phone, Google, Facebook and Apple sign-in, matching and real-time chat.', tech: 'Flutter · Firebase', repo: 'dreap' },
  { name: 'Groovee', text: 'Music, movies, games, shopping and chat in a single entertainment app.', tech: 'Flutter · just_audio', repo: 'groovee' },
  { name: 'A&B Travels', text: 'A travel product with a written PRD, a React web app, a Flutter app and Cloud Functions.', tech: 'React · Flutter · Firebase', repo: 'ANBTravles' },
  { name: 'prime_brower', text: 'A lightweight mobile web browser with accounts and push notifications.', tech: 'Flutter · WebView', repo: 'prime_brower' },
  { name: 'news_backend', text: 'JWT-secured news API with auth, categories and article routes.', tech: 'Dart Frog', repo: 'news_backend' },
  { name: 'Tic-Tac-Toe Online', text: 'Online multiplayer tic-tac-toe with sign-in, real-time sync, ads and in-app purchases.', tech: 'Flutter · Firebase RTDB', repo: 'tictactoe_1_0_8' },
];

/* Stack -------------------------------------------------------------------- */
export const STACK = [
  {
    title: 'Mobile & desktop',
    text: 'Cross-platform apps that feel native.',
    items: ['Flutter', 'Dart', 'BLoC', 'Riverpod', 'Stacked', 'Android', 'iOS'],
  },
  {
    title: 'Web',
    text: 'From content sites to app shells.',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'flart'],
  },
  {
    title: 'Backend & data',
    text: 'APIs, auth and real-time data.',
    items: ['Dart Frog', 'Node.js', 'Express', 'Firebase', 'Supabase', 'PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Ship & operate',
    text: 'Getting it out and keeping it up.',
    items: ['Git & GitHub', 'GitHub Actions', 'Vercel', 'Play Console', 'App Store Connect', 'Figma'],
  },
];

/* Store -------------------------------------------------------------------- */
export const OFFERS = [
  {
    tag: 'Boilerplate',
    title: 'Dreap: dating app kit',
    price: '$49',
    text: 'A complete Flutter and Firebase dating app with swipe gestures, matching, chat and payments.',
    features: ['Paystack and Stripe ready', 'Phone and social sign-in', 'Push notifications', 'Distance-based discovery', 'Real-time Firestore chat'],
    message: 'Hi Idris, I am interested in the Dreap dating app boilerplate.',
  },
  {
    tag: 'Full suite',
    title: 'Multi-vendor e-commerce',
    price: '$89',
    featured: true,
    text: 'A ready-to-deploy marketplace: customer app, merchant dashboard and the full order lifecycle.',
    features: ['Cart, taxes and checkout', 'Merchant storefront and inventory', 'Live order tracking', 'Customer–vendor chat', 'Stripe and Paystack payouts', 'Push alerts'],
    message: 'Hi Idris, I am interested in the multi-vendor e-commerce suite.',
  },
  {
    tag: 'Content app',
    title: 'Newsry: news aggregator',
    price: '$49',
    text: 'A news app with real-time updates, category feeds, offline bookmarks and light and dark themes.',
    features: ['Real-time cloud database', 'One-tap Google sign-in', 'Offline bookmarks', 'Push broadcasts', 'Light and dark themes'],
    message: 'Hi Idris, I am interested in the Newsry news aggregator.',
  },
];

export const OSS = [
  {
    title: 'flartdart',
    text: 'Flutter-style widgets for the web in pure Dart.',
    install: 'dart pub add flartdart',
    href: 'https://pub.dev/packages/flartdart',
    label: 'pub.dev',
  },
  {
    title: 'NearLink APK',
    text: 'Try offline LAN chat and calls on Android: install the build on two phones on the same Wi-Fi.',
    href: 'https://drive.google.com/drive/folders/1vCHoVbxWPdjBdg6dc_wrACrVu48tLUr9?usp=sharing',
    label: 'Download',
  },
];
