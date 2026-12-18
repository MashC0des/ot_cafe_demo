export interface SeatingOption {
  id: string;
  name: string;
  tagline: string;
  description: string;
  note: string;
  image: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category:
    | "Coffee"
    | "House Specials"
    | "Matcha"
    | "Frappe & Shake"
    | "Snaccc?"
    | "Desserts";
  price: number;
  description: string;
  isNew?: boolean;
  featured?: boolean;
  image: string;
}

export interface AddOnItem {
  title: string;
  price: number;
}

export interface StickyNoteItem {
  id: string;
  text: string;
  author: string;
  color: "pink" | "cream" | "green";
  rotate: number;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface JournalPost {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  body: string[];
}

export const BRAND = {
  name: "schmucks",
  displayTitle: "Schmucks",
  tagline: "Your daily neighbourhood café",
  subBio: "matcha | coffee | savoury",
  ctaLine: "Come, get schmucked!",
  address: "L4, beside Ashok Pan, Ashiyana Apartment, City Light Town, Athwa, Surat 395007",
  shortAddress: "L4, beside Ashok Pan · City Light, Surat",
  phone: "+91 92745 44599",
  shortPhone: "92745-44599",
  whatsappUrl: "https://api.whatsapp.com/send?phone=919274544599",
  instagramUrl: "https://www.instagram.com/getschmucked/?hl=en",
  mapsUrl: "https://www.google.com/search?kgmid=%2Fg%2F11zjr1wq6z&hl=en-IN&q=Schmucks",
  hours: "7:30 AM — 11:30 PM",
  rating: "4.4 ★ · 78 Google Reviews",
};

export const SEATING_OPTIONS: SeatingOption[] = [
  {
    id: "curbside",
    name: "Curbside Bistro Table",
    tagline: "Round white tables under the green awning beside Ashok Pan.",
    description:
      "Classic City Light hangout—iced matcha with green straws, folding chairs, and evening breeze.",
    note: "Walk-ins & Holds",
    image: "/images/menu-matcha.jpg",
  },
  {
    id: "takeaway",
    name: "Morning Car Takeaway",
    tagline: "Call 92745-44599 from the road—4-cup carriers & checkerboard boxes.",
    description:
      "Quick Schmucks runs from 7:30 AM sharp before lectures or office.",
    note: "From 7:30 AM",
    image: "/images/odd-redcup.jpg",
  },
  {
    id: "inside",
    name: "Schmucks Inside",
    tagline: "Under the wavy black arch beside the sticky-note wall.",
    description:
      "Cozy indoor seating made for solo dates, laptop sessions, and reading while you wait.",
    note: "Solo Dates & Work",
    image: "/images/menu-cortado.jpg",
  },
];

export const STICKY_NOTES: StickyNoteItem[] = [
  {
    id: "n1",
    text: "ladies, if he has money for GTA 6, he has money for your matcha",
    author: "@getschmucked",
    color: "pink",
    rotate: -4,
  },
  {
    id: "n2",
    text: "Coffee Cloud = coconut water + espresso foam. don't sleep on it.",
    author: "barista pick",
    color: "cream",
    rotate: 3,
  },
  {
    id: "n3",
    text: "Tiramisu drops ONLY ON SATURDAYS (₹290). come early.",
    author: "house rule",
    color: "green",
    rotate: -2,
  },
  {
    id: "n4",
    text: "Morning takeaway? call 92745-44599 while pulling up to City Light.",
    author: "7:30 am",
    color: "cream",
    rotate: 5,
  },
  {
    id: "n5",
    text: "The Sourdough Schmuckwich + Vietnamese Iced = unmatched solo date.",
    author: "city light regular",
    color: "pink",
    rotate: -5,
  },
  {
    id: "n6",
    text: "egg mayo, not literally. we keep it fun & savoury till 11:30 pm.",
    author: "snaccc?",
    color: "green",
    rotate: 2,
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // COFFEE
  {
    id: "vietnamese",
    name: "Vietnamese",
    category: "Coffee",
    price: 160,
    description: "bold espresso over chilled condensed milk & crystal ice",
    featured: true,
    image: "/images/odd-redcup.jpg",
  },
  {
    id: "espresso",
    name: "Espresso (I/H)",
    category: "Coffee",
    price: 100,
    description: "bright double pull, hot or iced",
    image: "/images/odd-redcup.jpg",
  },
  {
    id: "latte-cappuccino",
    name: "Latte / Cappuccino / Flat White",
    category: "Coffee",
    price: 150,
    description: "silky textured milk & house roast",
    image: "/images/menu-cortado.jpg",
  },
  {
    id: "house-cold-coffee",
    name: "House Cold Coffee",
    category: "Coffee",
    price: 150,
    description: "classic city light iced coffee run",
    image: "/images/menu-cortado.jpg",
  },
  {
    id: "cold-brew-tonic",
    name: "Cold Brew Tonic",
    category: "Coffee",
    price: 190,
    description: "slow cold brew over crisp tonic",
    image: "/images/menu-yuzu.jpg",
  },
  {
    id: "roasted-hazelnut-latte",
    name: "Roasted Hazelnut Latte (I/H)",
    category: "Coffee",
    price: 200,
    description: "toasted hazelnut warmth, hot or iced",
    image: "/images/menu-cortado.jpg",
  },

  // HOUSE SPECIALS
  {
    id: "coffee-cloud",
    name: "Coffee Cloud",
    category: "House Specials",
    price: 248,
    description: "coconut water + airy espresso coffee foam",
    featured: true,
    image: "/images/menu-yuzu.jpg",
  },
  {
    id: "cran-brew",
    name: "Cran Brew",
    category: "House Specials",
    price: 218,
    description: "cranberry juice + cold brew + tonic",
    featured: true,
    image: "/images/menu-yuzu.jpg",
  },
  {
    id: "deja-brew",
    name: "Deja Brew",
    category: "House Specials",
    price: 190,
    description: "sea salt + lemon + cold brew tonic",
    image: "/images/menu-yuzu.jpg",
  },
  {
    id: "sunkissed",
    name: "Sunkissed",
    category: "House Specials",
    price: 200,
    description: "cold brew + peach + berries + citrusy lemon kick",
    isNew: true,
    image: "/images/menu-yuzu.jpg",
  },
  {
    id: "g-and-t",
    name: "G&T",
    category: "House Specials",
    price: 228,
    description: "obviously not a g&t, but will make you addicted",
    image: "/images/menu-yuzu.jpg",
  },
  {
    id: "popcorn-latte",
    name: "Popcorn Latte",
    category: "House Specials",
    price: 248,
    description: "caramel latte + popcorn foam on top",
    image: "/images/menu-cortado.jpg",
  },
  {
    id: "cereal-latte",
    name: "Cereal Latte",
    category: "House Specials",
    price: 230,
    description: "childhood cereal + espresso + mocha",
    image: "/images/menu-cortado.jpg",
  },
  {
    id: "barely-baileys",
    name: "Barely Baileys",
    category: "House Specials",
    price: 240,
    description: "the schmuck's version of baileys",
    image: "/images/menu-cortado.jpg",
  },
  {
    id: "cookie-butter-latte",
    name: "Cookie Butter Latte",
    category: "House Specials",
    price: 260,
    description: "a buttery latte with serious cookie energy",
    isNew: true,
    image: "/images/menu-cortado.jpg",
  },

  // MATCHA
  {
    id: "matcha-cloud",
    name: "Matcha Cloud",
    category: "Matcha",
    price: 200,
    description: "chilled matcha crowned with silky cold cream foam",
    featured: true,
    image: "/images/menu-matcha.jpg",
  },
  {
    id: "pookie-berry-matcha",
    name: "Strawberry / Pookie Berry Matcha",
    category: "Matcha",
    price: 260,
    description: "strawberry crush layered beneath vibrant chilled matcha",
    featured: true,
    image: "/images/menu-matcha.jpg",
  },
  {
    id: "the-green-flag",
    name: "The Green Flag",
    category: "Matcha",
    price: 240,
    description: "pure green-flag iced matcha energy",
    image: "/images/menu-matcha.jpg",
  },
  {
    id: "peach-please",
    name: "Peach Please",
    category: "Matcha",
    price: 240,
    description: "sweet stone-fruit peach meets earthy matcha",
    image: "/images/menu-matcha.jpg",
  },
  {
    id: "bobo-girl-matcha",
    name: "Bobo Girl Matcha",
    category: "Matcha",
    price: 270,
    description: "creamy house signature blend (try with oat milk)",
    image: "/images/menu-matcha.jpg",
  },

  // FRAPPE & SHAKE
  {
    id: "biscoff-shake",
    name: "Biscoff / Nutella Shake",
    category: "Frappe & Shake",
    price: 220,
    description: "thick blended Lotus Biscoff or rich Nutella cream",
    image: "/images/menu-cortado.jpg",
  },
  {
    id: "mixed-berry-shake",
    name: "Mixed Berry Shake",
    category: "Frappe & Shake",
    price: 220,
    description: "cold blended berries & cream",
    image: "/images/menu-matcha.jpg",
  },

  // SNACCC?
  {
    id: "sourdough-schmuckwich",
    name: "The Sourdough Schmuckwich",
    category: "Snaccc?",
    price: 250,
    description: "pesto + sundried tomatoes + cheddar cheese",
    featured: true,
    image: "/images/menu-flatbread.jpg",
  },
  {
    id: "jalapeno-cheddar-bagel",
    name: "Jalapeno Cheddar Bagel",
    category: "Snaccc?",
    price: 200,
    description: "toasted bagel with cheddar & punchy jalapeños",
    featured: true,
    image: "/images/menu-croissant.jpg",
  },
  {
    id: "thecha-grilled-cheese",
    name: "Thecha Grilled Cheese",
    category: "Snaccc?",
    price: 220,
    description: "spicy thecha + molten cheese + golden toasted brioche bread",
    isNew: true,
    image: "/images/menu-tartine.jpg",
  },
  {
    id: "bombay-sourdough",
    name: "Bombay Sourdough",
    category: "Snaccc?",
    price: 240,
    description: "classic bombay sandwich, but make it sourdough",
    image: "/images/menu-flatbread.jpg",
  },
  {
    id: "shroom-toast",
    name: "Shroom Toast",
    category: "Snaccc?",
    price: 220,
    description: "sauteed savoury mushrooms on crisp country toast",
    image: "/images/menu-tartine.jpg",
  },
  {
    id: "pesto-paneer",
    name: "Pesto Paneer",
    category: "Snaccc?",
    price: 248,
    description: "grilled paneer + fresh pesto + tomatoes + melted cheese",
    isNew: true,
    image: "/images/menu-flatbread.jpg",
  },

  // DESSERTS
  {
    id: "tiramisu",
    name: "Tiramisu (Only on Saturdays)",
    category: "Desserts",
    price: 290,
    description: "espresso-soaked layers & mascarpone—saturdays only",
    featured: true,
    image: "/images/menu-cheesecake.jpg",
  },
  {
    id: "banana-bread",
    name: "Banana Bread",
    category: "Desserts",
    price: 190,
    description: "topped with peanut butter & granola",
    isNew: true,
    image: "/images/menu-cheesecake.jpg",
  },
  {
    id: "double-chocolate-cookie",
    name: "Double Chocolate Cookie",
    category: "Desserts",
    price: 130,
    description: "gooey dark chocolate chunk cookie",
    image: "/images/menu-croissant.jpg",
  },
];

export const ADD_ONS: AddOnItem[] = [
  { title: "Cold Foam", price: 50 },
  { title: "Oat / Almond Milk", price: 50 },
  { title: "Vanilla", price: 50 },
  { title: "Hazelnut", price: 50 },
  { title: "Caramel", price: 50 },
  { title: "Vanilla Scoop", price: 50 },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Such a cute neighbourhood stop—The Green Flag, Strawberry Matcha, and Matcha Cloud hit every time. Friendly staff & chill tables.",
    author: "Kavya Patel",
    role: "City Light",
  },
  {
    id: "t2",
    quote:
      "Came in for a quick morning takeaway and ended up staying inside with a Vietnamese iced coffee and The Sourdough Schmuckwich.",
    author: "Arjun Mehta",
    role: "Surat",
  },
  {
    id: "t3",
    quote:
      "Popcorn Latte, Cran Brew, and Saturday-only Tiramisu—Schmucks feels like your actual daily local hangout.",
    author: "Niharika Shah",
    role: "Athwa",
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: "come-get-schmucked",
    title: "Come, Get Schmucked: City Light's Daily Neighbourhood Café",
    category: "The Spot",
    date: "City Light · Surat",
    excerpt:
      "7:30 AM morning takeaways, green straws, and sticky-note walls beside Ashok Pan.",
    body: [
      "Schmucks was built to be the daily neighbourhood stop you actually look forward to—whether you're calling 92745-44599 from the car on your morning commute or clocking in indoors with a Matcha Cloud.",
      "Under our wavy black arch and forest-green tile counter, everything stays playful and unpretentious—from Snoopy stickers on iced cups to checkerboard boxes packed with sourdough schmuckwiches.",
    ],
  },
  {
    id: "house-specials",
    title: "Coffee Cloud, Cran Brew & Pookie Berry Matcha",
    category: "Menu Notes",
    date: "Sips & Snacccs",
    excerpt:
      "Why regulars swear by coconut-water espresso foam, childhood cereal lattes, and Saturday Tiramisu.",
    body: [
      "Our House Specials pair clean espresso and cold brew with playful textures—like Popcorn Latte crowned with caramel popcorn foam, or Coffee Cloud floating velvety espresso foam over chilled coconut water.",
      "On Saturdays, a limited batch of house Tiramisu drops until the tray is gone.",
    ],
  },
];
