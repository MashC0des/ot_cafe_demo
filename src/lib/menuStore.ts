import fs from "fs";
import path from "path";
import { MENU_ITEMS, MenuItem } from "@/data/cafeData";

export const MENU_CATEGORIES: MenuItem["category"][] = [
  "Coffee",
  "House Specials",
  "Matcha",
  "Frappe & Shake",
  "Snaccc?",
  "Desserts",
];

export const PRESET_MENU_IMAGES: Array<{ label: string; src: string }> = [
  { label: "Iced Matcha", src: "/images/menu-matcha.jpg" },
  { label: "Espresso / Red Cup", src: "/images/odd-redcup.jpg" },
  { label: "Latte / Cortado", src: "/images/menu-cortado.jpg" },
  { label: "Cold Brew / Tonic", src: "/images/menu-yuzu.jpg" },
  { label: "Odd Latte", src: "/images/odd-latte.jpg" },
  { label: "Sourdough / Flatbread", src: "/images/menu-flatbread.jpg" },
  { label: "Toast / Tartine", src: "/images/menu-tartine.jpg" },
  { label: "Bagel / Croissant", src: "/images/menu-croissant.jpg" },
  { label: "Dessert / Cheesecake", src: "/images/menu-cheesecake.jpg" },
];

const DATA_DIR = path.join(process.cwd(), "data");
const MENU_FILE = path.join(DATA_DIR, "menu.json");

// Global in-memory fallback for serverless/read-only hosts (e.g. Vercel demo)
const globalForMenu = globalThis as typeof globalThis & {
  __schmucksMenuMemory?: MenuItem[];
};

function loadInitialMenu(): MenuItem[] {
  try {
    if (fs.existsSync(MENU_FILE)) {
      const raw = fs.readFileSync(MENU_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore read errors on serverless hosts
  }
  return [...MENU_ITEMS];
}

export function readMenuItems(): MenuItem[] {
  if (!globalForMenu.__schmucksMenuMemory) {
    globalForMenu.__schmucksMenuMemory = loadInitialMenu();
  }
  try {
    if (fs.existsSync(MENU_FILE) && !process.env.VERCEL) {
      const raw = fs.readFileSync(MENU_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        globalForMenu.__schmucksMenuMemory = parsed;
      }
    }
  } catch {
    // fall back to in-memory copy
  }
  return [...globalForMenu.__schmucksMenuMemory];
}

export function writeMenuItems(items: MenuItem[]): void {
  globalForMenu.__schmucksMenuMemory = [...items];
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(MENU_FILE, JSON.stringify(items, null, 2), "utf-8");
  } catch {
    // Read-only filesystem (Vercel): safely stay in memory for live demo
  }
}

export function createUniqueMenuId(name: string, existing: MenuItem[]): string {
  const base =
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "menu-item";
  const used = new Set(existing.map((item) => item.id));
  if (!used.has(base)) return base;
  let count = 2;
  while (used.has(`${base}-${count}`)) {
    count += 1;
  }
  return `${base}-${count}`;
}
