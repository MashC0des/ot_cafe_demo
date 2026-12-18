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
    | "Coffee"
    | "House Specials"
    | "Matcha"
    | "Frappe & Shake"
    | "Snaccc?"
    | "Desserts";
  price: number;
  description: string;
  notes: string;
  isNew?: boolean;
  featured?: boolean;
  image: string;
}

export interface AddOnItem {
  title: string;
  price: number;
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
  name: "schmucks",
  displayTitle: "Schmucks",
  tagline: "Your daily neighbourhood café",
  subBio: "matcha | coffee | savoury",
  ctaLine: "Come, get schmucked!",
  address: "L4, beside Ashok Pan, Ashiyana Apartment, City Light Town, Athwa, Surat, Gujarat 395007",
  shortAddress: "L4, City Light Town · Athwa, Surat",
  phone: "+91 92745 44599",
  whatsappUrl: "https://api.whatsapp.com/send?phone=919274544599",
  instagramUrl: "https://www.instagram.com/getschmucked/?hl=en",
  mapsUrl:
    "https://www.google.com/search?kgmid=%2Fg%2F11zjr1wq6z&hl=en-IN&q=Schmucks",
  hours: "Mon – Sun · 7:30 AM — 11:30 PM",
  rating: "4.4 ★ · 78+ Google Reviews",
};

export const SPACES: SpaceItem[] = [
  {
    id: "curbside",
    name: "The Curbside Patio",
    tagline: "Forest-green awning, round bistro tables & morning takeaways.",
    description:
      "Right beside Ashok Pan in City Light Town—pull up a folding chair under our curved green COFFEE | MATCHA AND MORE fascia, or call 92745-44599 for quick car-window takeaways.",
    capacity: "Outdoor Seating · Curbside",
    features: [
      "Morning takeaway service from 7:30 AM",
      "Shaded forest-green canopy & bistro tables",
      "Lively City Light neighbourhood energy",
    ],
    image: "/images/space-courtyard.jpg",
  },
  {
    id: "wavy-bar",
    name: "The Wavy Arch Bar",
    tagline: "Matte black counter, green backsplash tiles & iced pours.",
    description:
      "Step inside beneath our sculpted wavy concrete arch to our matte-black espresso & matcha bar, framed by forest-green tilework, wooden bar stools, and backlit Snoopy sconces.",
    capacity: "Espresso & Matcha Counter",
    features: [
      "Signature cold-foam matchas & Vietnamese brews",
      "Two front-row wooden bar stools",
      "Oat & almond milk swaps available",
    ],
    image: "/images/odd-concrete.jpg",
  },
  {
    id: "schmucks-inside",
    name: "Schmucks Inside",
    tagline: "Sticky-note walls, calm booths & solo dates till 11:30 PM.",
    description:
      "Tucked beside the kitchen counter—warm wood paneling, sticky-note wall art around 'schmucks INSIDE', and cozy tables made for solo work sessions, book reads, and late-night hangouts.",
    capacity: "Indoor Room · Work & Hang",
    features: [
      "Calm indoor room for laptops & books",
      "Fresh sourdough schmuckwiches & snacccs",
      "Open daily 7:30 AM to 11:30 PM",
    ],
    image: "/images/odd-steelbar.jpg",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // COFFEE
  {
    id: "vietnamese",
    name: "Vietnamese",
    category: "Coffee",
    price: 160,
    description: "Bold house espresso over chilled sweet condensed milk and crystal ice.",
    notes: "Coffee · Crowd Favorite",
    featured: true,
    image: "/images/odd-redcup.jpg",
  },
  {
    id: "espresso",
    name: "Espresso (I/H)",
    category: "Coffee",
    price: 100,
    description: "Double shot pulled bright and syrupy—hot or over ice.",
    notes: "Coffee",
    image: "/images/odd-redcup.jpg",
  },
  {
    id: "latte-cappuccino",
    name: "Latte / Cappuccino / Flat White",
    category: "Coffee",
    price: 150,
    description: "Velvety steamed milk over house espresso, served hot or iced.",
    notes: "Coffee",
    image: "/images/menu-cortado.jpg",
  },
  {
    id: "roasted-hazelnut-latte",
    name: "Roasted Hazelnut Latte (I/H)",
    category: "Coffee",
    price: 200,
    description: "Toasted nutty hazelnut paired with balanced house espresso.",
    notes: "Coffee",
    image: "/images/menu-cortado.jpg",
  },
  {
    id: "cold-brew-tonic",
    name: "Cold Brew Tonic",
    category: "Coffee",
    price: 190,
    description: "Smooth house cold brew poured over crisp botanical tonic water.",
    notes: "Coffee",
    image: "/images/menu-yuzu.jpg",
  },

  // HOUSE SPECIALS
  {
    id: "coffee-cloud",
    name: "Coffee Cloud",
    category: "House Specials",
    price: 248,
    description: "Chilled coconut water topped with a light, velvety espresso coffee foam.",
    notes: "House Special",
    featured: true,
    image: "/images/menu-yuzu.jpg",
  },
  {
    id: "cran-brew",
    name: "Cran Brew",
    category: "House Specials",
    price: 218,
    description: "Tart cranberry juice layered with house cold brew and crisp tonic.",
    notes: "House Special",
    featured: true,
    image: "/images/menu-yuzu.jpg",
  },
  {
    id: "deja-brew",
    name: "Deja Brew",
    category: "House Specials",
    price: 190,
    description: "Sea salt, fresh lemon, and cold brew tonic—bright, savoury, refreshing.",
    notes: "House Special",
    image: "/images/menu-yuzu.jpg",
  },
  {
    id: "sunkissed",
    name: "Sunkissed",
    category: "House Specials",
    price: 200,
    description: "Cold brew with peach, mixed berries, and a citrusy lemon kick.",
    notes: "House Special",
    isNew: true,
    image: "/images/menu-yuzu.jpg",
  },
  {
    id: "g-and-t",
    name: "G&T",
    category: "House Specials",
    price: 228,
    description: "Obviously not a g&t, but will make you addicted.",
    notes: "House Special",
    image: "/images/menu-yuzu.jpg",
  },
  {
    id: "cereal-latte",
    name: "Cereal Latte",
    category: "House Specials",
    price: 230,
    description: "Childhood cereal milk meets espresso and rich mocha.",
    notes: "House Special",
    image: "/images/menu-cortado.jpg",
  },
  {
    id: "popcorn-latte",
    name: "Popcorn Latte",
    category: "House Specials",
    price: 248,
    description: "Caramel latte crowned with salted popcorn cold foam on top.",
    notes: "House Special",
    image: "/images/menu-cortado.jpg",
  },
  {
    id: "barely-baileys",
    name: "Barely Baileys",
    category: "House Specials",
    price: 240,
    description: "The schmuck's zero-proof creamy take on classic Irish cream.",
    notes: "House Special",
    image: "/images/menu-cortado.jpg",
  },
  {
    id: "cookie-butter-latte",
    name: "Cookie Butter Latte",
    category: "House Specials",
    price: 260,
    description: "A buttery latte with serious cookie energy.",
    notes: "House Special",
    isNew: true,
    image: "/images/menu-cortado.jpg",
  },

  // MATCHA
  {
    id: "matcha-cloud",
    name: "Matcha Cloud",
    category: "Matcha",
    price: 200,
    description: "Chilled ceremonial matcha topped with airy sweet cream cloud foam.",
    notes: "Matcha · Signature",
    featured: true,
    image: "/images/menu-matcha.jpg",
  },
  {
    id: "strawberry-matcha",
    name: "Strawberry / Pookie Berry Matcha",
    category: "Matcha",
    price: 260,
    description: "House strawberry compote swirled beneath vibrant green matcha and cream.",
    notes: "Matcha · Fan Favorite",
    featured: true,
    image: "/images/menu-matcha.jpg",
  },
  {
    id: "the-green-flag",
    name: "The Green Flag",
    category: "Matcha",
    price: 240,
    description: "Pure, refreshing iced matcha crafted for green-flag energy.",
    notes: "Matcha",
    image: "/images/menu-matcha.jpg",
  },
  {
    id: "peach-please",
    name: "Peach Please",
    category: "Matcha",
    price: 240,
    description: "Juicy stone-fruit peach layered with earthy chilled matcha.",
    notes: "Matcha",
    image: "/images/menu-matcha.jpg",
  },
  {
    id: "bobo-girl-matcha",
    name: "Bobo Girl Matcha",
    category: "Matcha",
    price: 270,
    description: "Rich, creamy signature matcha house blend (ask for oat milk).",
    notes: "Matcha",
    image: "/images/menu-matcha.jpg",
  },

  // FRAPPE & SHAKE
  {
    id: "biscoff-frappe",
    name: "Biscoff / Nutella Shake",
    category: "Frappe & Shake",
    price: 220,
    description: "Thick blended Lotus Biscoff or rich Nutella cream shake.",
    notes: "Frappe & Shake",
    image: "/images/menu-cortado.jpg",
  },
  {
    id: "mixed-berry-shake",
    name: "Mixed Berry Shake",
    category: "Frappe & Shake",
    price: 220,
    description: "Bright berries spun thick and creamy.",
    notes: "Frappe & Shake",
    image: "/images/menu-matcha.jpg",
  },

  // SNACCC? (SAVOURY)
  {
    id: "sourdough-schmuckwich",
    name: "The Sourdough Schmuckwich",
    category: "Snaccc?",
    price: 250,
    description: "Fresh basil pesto, sundried tomatoes, and melted cheddar on crisp sourdough.",
    notes: "Snaccc? · Signature",
    featured: true,
    image: "/images/menu-flatbread.jpg",
  },
  {
    id: "jalapeno-cheddar-bagel",
    name: "Jalapeno Cheddar Bagel",
    category: "Snaccc?",
    price: 200,
    description: "Warm toasted bagel loaded with sharp cheddar and punchy jalapeños.",
    notes: "Snaccc? · Crowd Favorite",
    featured: true,
    image: "/images/menu-croissant.jpg",
  },
  {
    id: "thecha-grilled-cheese",
    name: "Thecha Grilled Cheese",
    category: "Snaccc?",
    price: 220,
    description: "Spicy thecha, molten cheese, and golden toasted brioche bread.",
    notes: "Snaccc?",
    isNew: true,
    image: "/images/menu-tartine.jpg",
  },
  {
    id: "bombay-sourdough",
    name: "Bombay Sourdough",
    category: "Snaccc?",
    price: 240,
    description: "Classic Bombay sandwich, but make it sourdough.",
    notes: "Snaccc?",
    image: "/images/menu-flatbread.jpg",
  },
  {
    id: "shroom-toast",
    name: "Shroom Toast",
    category: "Snaccc?",
    price: 220,
    description: "Sauteed savoury mushrooms piled over warm toasted sourdough.",
    notes: "Snaccc?",
    image: "/images/menu-tartine.jpg",
  },
  {
    id: "pesto-paneer",
    name: "Pesto Paneer",
    category: "Snaccc?",
    price: 248,
    description: "Grilled paneer, fresh pesto, tomatoes, and melted cheese.",
    notes: "Snaccc?",
    isNew: true,
    image: "/images/menu-flatbread.jpg",
  },

  // DESSERTS
  {
    id: "tiramisu",
    name: "Tiramisu (Only on Saturdays)",
    category: "Desserts",
    price: 290,
    description: "Espresso-soaked layers with mascarpone cream—dropped exclusively every Saturday.",
    notes: "Dessert · Saturdays Only",
    featured: true,
    image: "/images/menu-cheesecake.jpg",
  },
  {
    id: "banana-bread",
    name: "Banana Bread",
    category: "Desserts",
    price: 190,
    description: "Warm house loaf topped with peanut butter and crunchy granola.",
    notes: "Dessert",
    isNew: true,
    image: "/images/menu-cheesecake.jpg",
  },
  {
    id: "double-chocolate-cookie",
    name: "Double Chocolate Cookie",
    category: "Desserts",
    price: 130,
    description: "Fudgy, crisp-edged dark chocolate cookie baked fresh for quick coffee runs.",
    notes: "Dessert",
    image: "/images/menu-croissant.jpg",
  },
];

export const ADD_ONS: AddOnItem[] = [
  { title: "Cold Foam", price: 50 },
  { title: "Oat / Almond Milk", price: 50 },
  { title: "Vanilla Syrup", price: 50 },
  { title: "Hazelnut", price: 50 },
  { title: "Caramel", price: 50 },
  { title: "Vanilla Scoop", price: 50 },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    headline: "Best matcha & solo-date vibe in City Light.",
    quote:
      "Such a cute neighbourhood coffee stop—The Green Flag, Strawberry Matcha, and Matcha Cloud hit every time. Quick friendly staff and great outdoor tables to hang out with friends.",
    author: "Kavya Patel",
    role: "City Light · Google Review",
  },
  {
    id: "t2",
    headline: "Vietnamese coffee & Jalapeño Bagel never miss.",
    quote:
      "Came in for a quick morning takeaway and ended up staying inside under the wavy arch with a Vietnamese iced coffee and The Sourdough Schmuckwich.",
    author: "Arjun Mehta",
    role: "Surat · Regular",
  },
  {
    id: "t3",
    headline: "Playful energy, solid prices, zero pretension.",
    quote:
      "Between Popcorn Latte, Cran Brew, and Saturday-only Tiramisu, Schmucks feels like your daily local spot rather than a stiff coffee bar.",
    author: "Niharika Shah",
    role: "Athwa · Google Review",
  },
  {
    id: "t4",
    headline: "Clocked in for the day with Coffee Cloud.",
    quote:
      "Quiet enough inside for solo work sessions, lively outside with green-straw iced drinks and fresh cookies. Easily our go-to spot till 11:30 PM.",
    author: "Dev Desai",
    role: "Designer · Surat",
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: "come-get-schmucked",
    title: "Come, Get Schmucked: City Light's Daily Neighbourhood Café",
    category: "The Spot",
    readTime: "2 min read",
    date: "City Light · Surat",
    excerpt:
      "7:30 AM morning takeaways, green straws, and tables beside Ashok Pan built for quick runs that turn into two-hour hangs.",
    body: [
      "We built Schmucks to be the daily neighbourhood stop you actually look forward to—whether you're calling 92745-44599 from the car on your morning commute or clocking in indoors with a Matcha Cloud.",
      "Beneath our wavy concrete arch and forest-green tile counter, everything is kept sharp, unpretentious, and fun—from Snoopy stickers on iced cups to checkerboard boxes packed with sourdough schmuckwiches.",
    ],
  },
  {
    id: "house-specials-and-matcha",
    title: "Behind the Specials: Coffee Cloud, Cran Brew & Pookie Berry Matcha",
    category: "Menu Notes",
    readTime: "3 min read",
    date: "Sips & Snacccs",
    excerpt:
      "Why our regulars swear by coconut-water espresso foam, childhood cereal lattes, and Saturday-only Tiramisu.",
    body: [
      "Coffee doesn't have to be serious to be dialed in. Our House Specials pair clean espresso and cold brew with playful textures—like Popcorn Latte crowned with caramel popcorn foam, or Coffee Cloud floating velvety espresso foam over chilled coconut water.",
      "On the Matcha side, Peach Please, The Green Flag, and Strawberry Matcha keep things bright all afternoon, while Saturday brings a fresh tray of house Tiramisu.",
    ],
  },
  {
    id: "snaccc-hour",
    title: "Where Is My Snaccc? Sourdough Schmuckwiches & Thecha Brioche",
    category: "Kitchen",
    readTime: "2 min read",
    date: "7:30 AM – 11:30 PM",
    excerpt:
      "Jalapeno Cheddar Bagels, Bombay Sourdough, and spicy Thecha Grilled Cheese crafted to pair with iced brews.",
    body: [
      "A great iced coffee needs an equally memorable bite. Our Snaccc? counter serves up crisp pesto-and-sundried-tomato Sourdough Schmuckwiches, warm Jalapeno Cheddar Bagels, and fiery Maharashtrian Thecha Grilled Cheese on toasted brioche.",
    ],
  },
];
