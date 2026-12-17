export interface SpaceItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  capacity: string;
  features: string[];
  image: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category:
    | "Black & Manual Brews"
    | "Milk & Remixed"
    | "Matcha & Kombucha"
    | "100% Veg Kitchen"
    | "Shop the Odd Side";
  price: number;
  description: string;
  notes: string;
  mustTry?: boolean;
  featured?: boolean;
  image: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  description: string;
  schedule: string;
  sketchKey: "vinyl" | "cowork" | "cupping" | "cinema" | "games" | "evenings";
}

export interface TestimonialItem {
  id: string;
  headline: string;
  quote: string;
  author: string;
  role: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface JournalPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  body: string[];
}

export const BRAND = {
  name: "OddThree",
  fullName: "OddThree Coffee Club",
  tagline: "we weren't meant to do the ordinary, so we made a cafe that brews otherwise.",
  shortTagline: "we are odd people and we like odd stuff.",
  address: "3rd Floor, 310, IWC, VIP Rd, Vesu, Surat, Gujarat 395007",
  shortAddress: "3rd Floor · 310, IWC, Vesu",
  phone: "+91 98988 11030",
  whatsappUrl: "https://api.whatsapp.com/send?phone=919898811030",
  instagramUrl: "https://www.instagram.com/odd.three/?hl=en",
  mapsUrl: "https://share.google/AiGLzAZ2gFEI869TX",
  linktreeUrl: "https://linktr.ee/oddthree",
  hours: "Mon – Sun · 8:30 AM — 12:00 AM",
  rating: "4.8 ★ · 111+ Google Reviews",
};

export const PHILOSOPHY_PILLARS = [
  {
    title: "Odd Coffee",
    subtitle: "V60, KALITA, AEROPRESS & NITRO",
  },
  {
    title: "Odd People",
    subtitle: "GOOD COFFEE. BETTER COMPANY.",
  },
  {
    title: "Odd Place",
    subtitle: "CONCRETE, WARM LIGHT & CALM",
  },
  {
    title: "Odd Food",
    subtitle: "100% VEGETARIAN ALL-DAY KITCHEN",
  },
];

export const SPACES: SpaceItem[] = [
  {
    id: "steel-bar",
    name: "The Steel Bar",
    tagline: "Brushed stainless steel, red ceramic cups & manual pours.",
    description:
      "Step past our curved glass entrance on the 3rd floor of IWC straight into our brushed-steel espresso and slow-pour counter—where single-origin V60s, Nitro cold brews, and signature red cups are pulled live.",
    capacity: "Slow Bar & Counter",
    features: [
      "Manual V60, Kalita & AeroPress brews",
      "Clarified & Barrel-aged Cold Brews",
      "Direct barista bean & roast recommendations",
    ],
    image: "/images/odd-steelbar.jpg",
  },
  {
    id: "concrete-floor",
    name: "The Concrete Floor",
    tagline: "Textured raw concrete, warm LED light & tables built to stay.",
    description:
      "Designed with raw concrete surfaces softened by warm recessed ceiling light, leather seating, and dark round tables made for unplanned conversations, quiet laptop focus, and chess afternoons.",
    capacity: "Main Floor · Work & Hang",
    features: [
      "Modern industrial concrete acoustics",
      "Dedicated plugs & calm daytime playlist",
      "Reading Room & pop-up community seating",
    ],
    image: "/images/space-study.jpg",
  },
  {
    id: "balcony",
    name: "The Balcony Terrace",
    tagline: "Open-air greenery, evening breeze & Vesu city views.",
    description:
      "An airy 3rd-floor outdoor terrace lined with foliage and shaded seating—ideal for golden-hour Coffee & Orange tonics, house-brewed kombucha, and midnight catch-ups.",
    capacity: "Outdoor Terrace · 3rd Floor",
    features: [
      "Lush potted greenery & fresh air",
      "Open daily until 12:00 AM",
      "Free lot & street parking at IWC",
    ],
    image: "/images/space-courtyard.jpg",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "one-and-one",
    name: "One & One",
    category: "Milk & Remixed",
    price: 310,
    description:
      "A single espresso served side by side with a velvety flat white in our signature red ceramic—experience the same roast two ways.",
    notes: "Must Try · Dual Expression",
    mustTry: true,
    featured: true,
    image: "/images/odd-latte.jpg",
  },
  {
    id: "coffee-and-orange",
    name: "Coffee & Orange",
    category: "Milk & Remixed",
    price: 320,
    description:
      "Bright espresso layered over freshly pressed citrus and chilled aromatics—crisp, bitter-sweet, and unmistakably refreshing.",
    notes: "Must Try · Coffee, Remixed",
    mustTry: true,
    featured: true,
    image: "/images/menu-yuzu.jpg",
  },
  {
    id: "cold-foam-matcha",
    name: "Cold Foam Matcha",
    category: "Matcha & Kombucha",
    price: 350,
    description:
      "Ceremonial-grade matcha whisked cold and topped with silky salted sweet cream foam. Available with oat or almond milk.",
    notes: "Must Try · Beyond Coffee",
    mustTry: true,
    featured: true,
    image: "/images/menu-matcha.jpg",
  },
  {
    id: "shroom-toast",
    name: "Shroom Toast",
    category: "100% Veg Kitchen",
    price: 420,
    description:
      "Country sourdough loaf layered with sautéed wild mushrooms, whipped savory cream, herbs, and aged parmesan shavings.",
    notes: "Must Try · 100% Vegetarian",
    mustTry: true,
    featured: true,
    image: "/images/menu-tartine.jpg",
  },
  {
    id: "butter-croissant",
    name: "Artisan Butter Croissant",
    category: "100% Veg Kitchen",
    price: 250,
    description:
      "Flaky laminated cultured-butter croissant baked fresh every morning—crisp golden layers with a tender honeycomb crumb.",
    notes: "Bakery · Served Warm",
    mustTry: true,
    featured: true,
    image: "/images/menu-croissant.jpg",
  },
  {
    id: "nutella-biscoff-cheesecake",
    name: "Nutella / Biscoff Cheesecake",
    category: "100% Veg Kitchen",
    price: 360,
    description:
      "Velvety baked cheesecake finished with rich hazelnut chocolate or caramelized Lotus Biscoff spread. Guilty pleasure.",
    notes: "Dessert · Eggless",
    featured: true,
    image: "/images/menu-cheesecake.jpg",
  },
  {
    id: "hummus-bowl",
    name: "Hummus Bowl",
    category: "100% Veg Kitchen",
    price: 390,
    description:
      "Whipped chickpea hummus paired with roasted seasonal vegetables, crisp greens, warm country bread, and herb oil.",
    notes: "Must Try · Wholesome",
    mustTry: true,
    featured: true,
    image: "/images/menu-flatbread.jpg",
  },
  {
    id: "v60-pourover",
    name: "V60 / Kalita / AeroPress",
    category: "Black & Manual Brews",
    price: 260,
    description:
      "Hand-brewed filter coffee pulled to order across rotating single-origin beans—from deep chocolatey profiles to bright florals.",
    notes: "Manual Brew · Ask Barista",
    image: "/images/menu-cortado.jpg",
  },
  {
    id: "nitro-brew",
    name: "Nitro Brew",
    category: "Black & Manual Brews",
    price: 350,
    description:
      "Slow-steeped house cold brew infused with nitrogen for a cascading, Guinness-like velvety texture with zero dairy.",
    notes: "Must Try · Cold Brew",
    mustTry: true,
    image: "/images/odd-redcup.jpg",
  },
  {
    id: "smoked-rosemary",
    name: "Smoked Rosemary",
    category: "Milk & Remixed",
    price: 290,
    description:
      "Chilled espresso and botanical fizz kissed with charred fresh rosemary aroma—herbal, smoky, and crisp.",
    notes: "Must Try · Coffee, Remixed",
    mustTry: true,
    image: "/images/menu-yuzu.jpg",
  },
  {
    id: "mont-blanc",
    name: "Mont Blanc",
    category: "Milk & Remixed",
    price: 330,
    description:
      "Signature house favourite balancing bold chilled espresso beneath whipped orange-zest and chocolate-dusted cream.",
    notes: "House Favourite",
    mustTry: true,
    image: "/images/menu-cortado.jpg",
  },
  {
    id: "house-kombucha",
    name: "House-Brewed Kombucha",
    category: "Matcha & Kombucha",
    price: 260,
    description:
      "Small-batch fermented probiotic tea brewed in-house with bright seasonal botanicals.",
    notes: "Must Try · Fermented In-House",
    mustTry: true,
    image: "/images/menu-yuzu.jpg",
  },
  {
    id: "egg-mayo-not-literally",
    name: "“egg mayo, not literally”",
    category: "100% Veg Kitchen",
    price: 340,
    description:
      "Our signature Japanese-style milk-bread sando crafted with seasoned silken tofu—100% vegetarian, surprisingly authentic.",
    notes: "Japanese Sando · 100% Veg",
    image: "/images/menu-tartine.jpg",
  },
  {
    id: "thecha-toast",
    name: "Thecha Open Toast",
    category: "100% Veg Kitchen",
    price: 390,
    description:
      "Artisan country loaf crowned with fiery Maharashtrian green chili-peanut thecha, creamy cheese, and micro-herbs.",
    notes: "Must Try · Local Twist",
    mustTry: true,
    image: "/images/menu-flatbread.jpg",
  },
  {
    id: "odd-side-beans",
    name: "Roasted Filter & Espresso Beans",
    category: "Shop the Odd Side",
    price: 650,
    description:
      "Take OddThree home—whole bean or custom-ground bags roasted for pour-overs, AeroPress, and home espresso.",
    notes: "250g Bag · Ask for Roast",
    image: "/images/odd-steelbar.jpg",
  },
  {
    id: "cold-brew-bottle",
    name: "House Cold Brew Bottle",
    category: "Shop the Odd Side",
    price: 480,
    description:
      "Ready-to-pour glass bottle of our 18-hour small-batch cold brew concentrate for your fridge at home.",
    notes: "500ml Glass Bottle",
    image: "/images/odd-redcup.jpg",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "reading-room",
    title: "Reading Room",
    description:
      "Silent communal reading sessions hosted with @openbook.srt—bring a book, pick a corner, and linger over a red cup.",
    schedule: "Thursdays · 4 – 6 PM",
    sketchKey: "cowork",
  },
  {
    id: "noosh-ritual",
    title: "The NOOSH Ritual",
    description:
      "Weekend bite-and-brew flavor experiments pairing small-batch menu creations with custom coffee remixes.",
    schedule: "Pop-Up · Saturdays 2 PM",
    sketchKey: "evenings",
  },
  {
    id: "manual-brews",
    title: "Manual Brew Bar",
    description:
      "Explore V60, Kalita, and AeroPress extractions side-by-side with our baristas—from chocolatey comfort to bright citrus.",
    schedule: "Daily · 8:30 AM – 12 AM",
    sketchKey: "cupping",
  },
  {
    id: "table-nights",
    title: "Unplanned Conversations",
    description:
      "Chess boards, familiar faces, and dark round tables that somehow keep you talking long past your first cup.",
    schedule: "Evenings · Main Floor",
    sketchKey: "games",
  },
  {
    id: "vinyl-calm",
    title: "Quiet Work Hours",
    description:
      "Calm music, concrete acoustics, steady power access, and thoughtful hospitality on the 3rd floor of IWC.",
    schedule: "Daily · Daytime Focus",
    sketchKey: "vinyl",
  },
  {
    id: "balcony-late",
    title: "Midnight on the Terrace",
    description:
      "House-brewed kombucha, Ice & Fire pours, and 60% dark hot chocolate out on the Vesu balcony until midnight.",
    schedule: "Open Till 12:00 AM",
    sketchKey: "cinema",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    headline: "Thoughtfully designed concrete & warm light.",
    quote:
      "Great for coffee lovers and anyone who appreciates modern industrial aesthetics—warm recessed lighting, comfortable seating, and a calm, inviting atmosphere that keeps you staying a while.",
    author: "Sidharth Agarwal",
    role: "Vesu · Google Review",
  },
  {
    id: "t2",
    headline: "Manual brews dialed in by people who care.",
    quote:
      "One of the best spots in Surat for V60 pour-overs, Vietnamese coffee, and Nitro brew. The baristas genuinely talk you through every bean without any pretension.",
    author: "Riya Desai",
    role: "Specialty Coffee Regular",
  },
  {
    id: "t3",
    headline: "Tables that somehow keep you here.",
    quote:
      "Came in for a quick Cold Foam Matcha and ended up spending three hours between Shroom Toast, Reading Room quiet, and catching up on the 3rd-floor balcony.",
    author: "Karan Mehta",
    role: "Architect · Surat",
  },
  {
    id: "t4",
    headline: "100% vegetarian food that actually excites.",
    quote:
      "The Thecha Open Toast and the tofu “egg mayo, not literally” sando prove you don't need ordinary cafe fare. Easily our go-to hangout in Vesu till midnight.",
    author: "Ananya Shah",
    role: "Community Member",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Where is OddThree Coffee Club located and is parking available?",
    answer:
      "Find us on the 3rd Floor, Shop 310, IWC (International Wealth Centre), VIP Road, Vesu, Surat 395007. Both free parking-lot and street parking are available right at IWC.",
  },
  {
    id: "faq-2",
    question: "What are your daily hours?",
    answer:
      "We're open Monday through Sunday from 8:30 AM until 12:00 AM midnight—whether you're dropping in for an early morning flat white or a late-night kombucha on the terrace.",
  },
  {
    id: "faq-3",
    question: "Is the kitchen 100% vegetarian and do you have dairy-free options?",
    answer:
      "Yes—our entire food menu is 100% vegetarian (prices + 5% GST). For beverages, you can swap in oat milk, almond milk, or distilled milk (₹60), jaggery/honey (₹50), or zero-sugar tonic.",
  },
  {
    id: "faq-4",
    question: "Do you sell coffee beans and cold brew bottles to take home?",
    answer:
      "Yes—ask at the bar for “Shop the Odd Side”: roasted filter and espresso beans, brewing equipment, bottled cold brew, and house chocolate bars.",
  },
  {
    id: "faq-5",
    question: "How do we join Reading Room or reserve for a group?",
    answer:
      "Walk-ins are always welcome, or you can hold a table online here or message us directly on WhatsApp at +91 98988 11030.",
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: "three-odd-founders",
    title: "Why We Called It OddThree",
    category: "Our Story",
    readTime: "2 min read",
    date: "Vesu · Surat",
    excerpt:
      "We are three odd founders behind this coffee club—united by a vision of bringing the best coffees across the world to Surat.",
    body: [
      "We weren't meant to do the ordinary, so we built a 3rd-floor room in IWC, Vesu where specialty coffee feels effortless rather than intimidating.",
      "From raw concrete walls and brushed stainless steel at the bar to red ceramic cups and warm indirect lighting, every corner was shaped for unhurried conversation.",
      "We are odd people, and we like odd stuff—whether that means pairing fresh orange juice with espresso, fermenting our own kombucha, or hosting Reading Room Thursdays.",
    ],
  },
  {
    id: "coffee-remixed",
    title: "Coffee, Remixed: Citrus, Smoked Rosemary & Nitro",
    category: "Brew Lab",
    readTime: "3 min read",
    date: "Slow Bar Notes",
    excerpt:
      "Beyond the classic flat white—how we build bright, zero-pretension cold espresso pairings for Surat's warm evenings.",
    body: [
      "Our “Coffee, Remixed” list started with a simple question: how do we showcase high-altitude floral and citrus notes in ways that feel crisp in 35°C afternoons?",
      "Coffee & Orange pairs freshly pulled espresso with sweet-tart citrus; Smoked Rosemary layers charred botanical aromatics over chilled tonic; and Mont Blanc crowns cold espresso with orange-zest cream.",
    ],
  },
  {
    id: "tables-that-keep-you-here",
    title: "Tables That Somehow Keep You Here",
    category: "Community",
    readTime: "2 min read",
    date: "Coffee Club",
    excerpt:
      "Good coffee. Better company. Why community rituals matter as much as extraction ratios.",
    body: [
      "A coffee club only comes alive when people stay past the last sip. That's why our tables host @openbook.srt Reading Room hours, chess games, and experimental bite-and-brew pop-ups like The NOOSH Ritual.",
      "Whether you come alone with a laptop at 9 AM or bring friends to the balcony terrace at 11 PM, there's always room to pull up a chair.",
    ],
  },
];
