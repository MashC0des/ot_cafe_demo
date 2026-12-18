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
    | "Japanese Style Sandos"
    | "Open Toasts"
    | "Bagels"
    | "Country Loaf & Croissant"
    | "Beverages"
    | "Shop the Odd Side";
  price: number;
  description: string;
  notes: string;
  mustTry?: boolean;
  featured?: boolean;
  image: string;
}

export interface AddOnItem {
  title: string;
  price?: number;
  details: string;
}

export interface TestimonialItem {
  id: string;
  headline: string;
  quote: string;
  author: string;
  role: string;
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
  // JAPANESE STYLE SANDOS
  {
    id: "egg-mayo-not-literally",
    name: "egg mayo, not literally",
    category: "Japanese Style Sandos",
    price: 340,
    description: "classic japanese style tofu, spiced mayo and parsley",
    notes: "Japanese Style Sando · 100% Veg",
    featured: true,
    image: "/images/menu-tartine.jpg",
  },
  {
    id: "kimchi-melt",
    name: "kimchi melt",
    category: "Japanese Style Sandos",
    price: 350,
    description: "korean kimchi, three cheese blend and spicy mayo",
    notes: "Japanese Style Sando",
    image: "/images/menu-tartine.jpg",
  },
  {
    id: "jalapeno-popper",
    name: "jalapeno popper",
    category: "Japanese Style Sandos",
    price: 340,
    description: "fresh & pickled jalapeno cream cheese, cheese blend and parsley",
    notes: "Japanese Style Sando",
    mustTry: true,
    image: "/images/menu-tartine.jpg",
  },
  {
    id: "mushroom-and-slaw",
    name: "mushroom & slaw",
    category: "Japanese Style Sandos",
    price: 360,
    description: "sauteed mushrooms, spicy red cabbage slaw and smoked cheddar cheese slice",
    notes: "Japanese Style Sando",
    image: "/images/menu-tartine.jpg",
  },
  {
    id: "gochujang-chickpea",
    name: "gochujang chickpea",
    category: "Japanese Style Sandos",
    price: 380,
    description: "smashed gochujang chickpea salad, caramelised onions and chilli crisp",
    notes: "Japanese Style Sando",
    image: "/images/menu-tartine.jpg",
  },

  // OPEN TOASTS
  {
    id: "avocado-toast",
    name: "avocado toast",
    category: "Open Toasts",
    price: 390,
    description: "guac, pickled onions and crumbled feta",
    notes: "Open Toast",
    image: "/images/menu-tartine.jpg",
  },
  {
    id: "bruschetta",
    name: "bruschetta",
    category: "Open Toasts",
    price: 350,
    description: "fresh cherry tomatoes, onions, garlic and basil marinated in olive oil and balsamic vinaigrette topped with feta and balsamic glaze",
    notes: "Open Toast",
    image: "/images/menu-flatbread.jpg",
  },
  {
    id: "beans-on-toast",
    name: "beans on toast",
    category: "Open Toasts",
    price: 380,
    description: "masala beans, pineapple salsa, arugula and shaved parmesan",
    notes: "Open Toast",
    image: "/images/menu-flatbread.jpg",
  },
  {
    id: "shroom-toast",
    name: "shroom toast",
    category: "Open Toasts",
    price: 420,
    description: "creamy rich mushroom pate, sauteed mushrooms, fried onions, arugula and shaved parmesan",
    notes: "Open Toast",
    mustTry: true,
    featured: true,
    image: "/images/menu-tartine.jpg",
  },

  // BAGELS
  {
    id: "cream-cheese-bagel",
    name: "cream cheese bagel",
    category: "Bagels",
    price: 280,
    description: "classic herbed cream cheese",
    notes: "Bagels",
    image: "/images/menu-croissant.jpg",
  },
  {
    id: "classic-veggie-bagel",
    name: "classic veggie bagel",
    category: "Bagels",
    price: 300,
    description: "herbed cream cheese, fresh veggies and smoked cheddar cheese slice",
    notes: "Bagels",
    image: "/images/menu-croissant.jpg",
  },
  {
    id: "hummus-veggie-bagel",
    name: "hummus & veggie bagel",
    category: "Bagels",
    price: 340,
    description: "classic hummus, fresh veggies and chilli crisp",
    notes: "Bagels",
    image: "/images/menu-flatbread.jpg",
  },
  {
    id: "chimichurri-bagel",
    name: "chimichurri bagel",
    category: "Bagels",
    price: 340,
    description: "classic chimichurri, tomatoes and shaved parmesan",
    notes: "Bagels",
    mustTry: true,
    featured: true,
    image: "/images/menu-flatbread.jpg",
  },

  // COUNTRY LOAF & CROISSANT
  {
    id: "fresh-pesto-sandwich",
    name: "fresh pesto sandwich",
    category: "Country Loaf & Croissant",
    price: 390,
    description: "fresh pesto, tomatoes, arugula and fresh mozzarella",
    notes: "Country Loaf",
    image: "/images/menu-flatbread.jpg",
  },
  {
    id: "thecha-sandwich",
    name: "thecha",
    category: "Country Loaf & Croissant",
    price: 390,
    description: "Maharashtrian style spicy thecha chutney and cheese blend",
    notes: "Country Loaf",
    mustTry: true,
    image: "/images/menu-flatbread.jpg",
  },
  {
    id: "classic-grilled-cheese",
    name: "classic grilled cheese",
    category: "Country Loaf & Croissant",
    price: 360,
    description: "three cheese blend and fresh jalapeno served with chilli crisp",
    notes: "Country Loaf",
    image: "/images/menu-tartine.jpg",
  },
  {
    id: "butter-croissant",
    name: "butter croissant",
    category: "Country Loaf & Croissant",
    price: 250,
    description: "laminated cultured-butter pastry baked flaky and golden every morning",
    notes: "Croissant",
    featured: true,
    image: "/images/menu-croissant.jpg",
  },
  {
    id: "chocolate-croissant",
    name: "chocolate croissant",
    category: "Country Loaf & Croissant",
    price: 320,
    description: "flaky laminated dough folded around rich dark chocolate batons",
    notes: "Croissant",
    image: "/images/menu-croissant.jpg",
  },
  {
    id: "tomato-basil-croissant",
    name: "tomato basil croissant",
    category: "Country Loaf & Croissant",
    price: 320,
    description: "tomato, fresh basil, balsamic vinaigrette and smoked cheese.",
    notes: "Croissant",
    mustTry: true,
    image: "/images/menu-cheesecake.jpg",
  },

  // BEVERAGES
  {
    id: "one-and-one",
    name: "one & one",
    category: "Beverages",
    price: 310,
    description: "single espresso served alongside a velvety flat white in our red ceramic cup",
    notes: "Milk & Cold Coffee",
    mustTry: true,
    featured: true,
    image: "/images/odd-latte.jpg",
  },
  {
    id: "coffee-and-orange",
    name: "coffee & orange",
    category: "Beverages",
    price: 320,
    description: "bright espresso layered over cold-pressed orange and chilled aromatics",
    notes: "Coffee, Remixed",
    mustTry: true,
    featured: true,
    image: "/images/menu-yuzu.jpg",
  },
  {
    id: "smoked-rosemary",
    name: "smoked rosemary",
    category: "Beverages",
    price: 290,
    description: "chilled espresso and tonic infused with fresh charred rosemary",
    notes: "Coffee, Remixed",
    mustTry: true,
    image: "/images/menu-yuzu.jpg",
  },
  {
    id: "cold-foam-matcha",
    name: "cold foam matcha",
    category: "Beverages",
    price: 350,
    description: "ceremonial matcha whisked over milk and crowned with silky sweet cream foam",
    notes: "Matcha",
    mustTry: true,
    featured: true,
    image: "/images/menu-matcha.jpg",
  },
  {
    id: "v60-pourover",
    name: "v60 / kalita / aeropress",
    category: "Beverages",
    price: 260,
    description: "manual filter pours across rotating single-origin roasts",
    notes: "Manual Brew",
    image: "/images/menu-cortado.jpg",
  },
  {
    id: "nitro-brew",
    name: "nitro brew",
    category: "Beverages",
    price: 350,
    description: "nitrogen-infused cold brew with a smooth, cascading velvety crema",
    notes: "Cold Brew",
    mustTry: true,
    image: "/images/odd-redcup.jpg",
  },
  {
    id: "house-kombucha",
    name: "house-brewed kombucha",
    category: "Beverages",
    price: 260,
    description: "small-batch fermented tea brewed in-house with crisp botanicals",
    notes: "Beyond Coffee",
    mustTry: true,
    image: "/images/menu-yuzu.jpg",
  },

  // SHOP THE ODD SIDE
  {
    id: "roasted-filter-beans",
    name: "roasted filter coffee beans",
    category: "Shop the Odd Side",
    price: 650,
    description: "small-batch light & medium filter roasts—ask for current origin options",
    notes: "Shop the Odd Side",
    image: "/images/odd-steelbar.jpg",
  },
  {
    id: "roasted-espresso-beans",
    name: "roasted espresso coffee beans",
    category: "Shop the Odd Side",
    price: 680,
    description: "rich espresso blends dialed in for home machines & moka pots",
    notes: "Shop the Odd Side",
    image: "/images/odd-redcup.jpg",
  },
  {
    id: "cold-brew-bottle",
    name: "cold brew bottle",
    category: "Shop the Odd Side",
    price: 480,
    description: "ready-to-pour bottle of OddThree house cold brew + ask for brewing equipment & chocolate bars",
    notes: "Shop the Odd Side",
    image: "/images/odd-concrete.jpg",
  },
];

export const SHOP_ODD_SIDE = [
  "roasted filter coffee beans",
  "roasted espresso coffee beans",
  "coffee brewing equipment",
  "cold brew bottle",
  "chocolate bar",
];

export const ADD_ONS: AddOnItem[] = [
  {
    title: "beans options",
    details: "ask our barista for beans options",
  },
  {
    title: "flavour options",
    price: 40,
    details: "vanilla; hazelnut; caramel",
  },
  {
    title: "double caffeine",
    price: 120,
    details: "double the amount of coffee used",
  },
  {
    title: "milk options",
    price: 60,
    details: "distilled milk; oat milk; almond milk",
  },
  {
    title: "zero sugar tonic",
    price: 60,
    details: "schweppes zero sugar indian tonic",
  },
  {
    title: "sweetener options",
    price: 50,
    details: "jaggery syrup; honey",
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
      "The Thecha sandwich and the tofu “egg mayo, not literally” sando prove you don't need ordinary cafe fare. Easily our go-to hangout in Vesu till midnight.",
    author: "Ananya Shah",
    role: "Community Member",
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
      "Coffee & Orange pairs freshly pulled espresso with sweet-tart citrus; Smoked Rosemary layers charred botanical aromatics over chilled tonic; and Nitro Brew delivers effortless velvet texture.",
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
