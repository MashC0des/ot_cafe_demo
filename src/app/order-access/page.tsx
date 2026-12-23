"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  RefreshCw,
  Search,
  Plus,
  Trash2,
  X,
  Clock,
  Coffee,
  CheckCircle2,
  Flame,
  Ban,
  Lock,
  LogOut,
  Eye,
  EyeOff,
  Pencil,
  UtensilsCrossed,
  ClipboardList,
} from "lucide-react";
import { MENU_ITEMS, MenuItem } from "@/data/cafeData";
import { SchmucksNewBadge, SchmucksSnoopyIcon } from "@/components/SchmucksMark";
import type {
  CoffeeOrder,
  OrderFulfillment,
  OrderStatus,
} from "@/lib/orderStore";

interface OrderStats {
  total: number;
  active: number;
  pending: number;
  brewing: number;
  ready: number;
  completed: number;
  cancelled: number;
  revenue: number;
}

const STATUS_TABS: Array<"All" | OrderStatus> = [
  "All",
  "Pending",
  "Brewing",
  "Ready",
  "Completed",
  "Cancelled",
];

const MENU_CATEGORIES: MenuItem["category"][] = [
  "Coffee",
  "House Specials",
  "Matcha",
  "Frappe & Shake",
  "Snaccc?",
  "Desserts",
];

const PRESET_MENU_IMAGES = [
  { label: "Iced Matcha", src: "/images/menu-matcha.jpg" },
  { label: "Red Cup", src: "/images/odd-redcup.jpg" },
  { label: "Latte", src: "/images/menu-cortado.jpg" },
  { label: "Cold Brew", src: "/images/menu-yuzu.jpg" },
  { label: "Odd Latte", src: "/images/odd-latte.jpg" },
  { label: "Sourdough", src: "/images/menu-flatbread.jpg" },
  { label: "Toast", src: "/images/menu-tartine.jpg" },
  { label: "Bagel", src: "/images/menu-croissant.jpg" },
  { label: "Dessert", src: "/images/menu-cheesecake.jpg" },
];

const STATUS_STYLES: Record<
  OrderStatus,
  { bg: string; text: string; border: string }
> = {
  Pending: {
    bg: "bg-[#F4D35E]",
    text: "text-[#14231B]",
    border: "border-[#14231B]",
  },
  Brewing: {
    bg: "bg-[#F7C6D0]",
    text: "text-[#173F2D]",
    border: "border-[#14231B]",
  },
  Ready: {
    bg: "bg-[#173F2D]",
    text: "text-[#F7C6D0]",
    border: "border-[#14231B]",
  },
  Completed: {
    bg: "bg-[#FAF5EB]",
    text: "text-[#173F2D]",
    border: "border-[#173F2D]/40",
  },
  Cancelled: {
    bg: "bg-white",
    text: "text-[#C42B2B]",
    border: "border-[#C42B2B]/50",
  },
};

function formatTimeAgo(iso: string, nowMs: number): string {
  const diffMs = nowMs - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

export default function OrderAccessPage() {
  // Auth state
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState<string>("");
  const [loginId, setLoginId] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState<"orders" | "menu">("orders");

  // Orders state
  const [orders, setOrders] = useState<CoffeeOrder[]>([]);
  const [stats, setStats] = useState<OrderStats>({
    total: 0,
    active: 0,
    pending: 0,
    brewing: 0,
    ready: 0,
    completed: 0,
    cancelled: 0,
    revenue: 0,
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [filterStatus, setFilterStatus] = useState<"All" | OrderStatus>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  // Menu state
  const [menuItems, setMenuItems] = useState<MenuItem[]>(MENU_ITEMS);
  const [menuCategory, setMenuCategory] = useState<"All" | MenuItem["category"]>("All");
  const [menuSearch, setMenuSearch] = useState("");
  const [menuBusyId, setMenuBusyId] = useState<string | null>(null);
  const [menuToast, setMenuToast] = useState<string | null>(null);

  // Add / Edit Menu Modal State
  const [showMenuModal, setShowMenuModal] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [mName, setMName] = useState("");
  const [mCategory, setMCategory] = useState<MenuItem["category"]>("Coffee");
  const [mPrice, setMPrice] = useState("");
  const [mDescription, setMDescription] = useState("");
  const [mImage, setMImage] = useState("/images/menu-cortado.jpg");
  const [mIsNew, setMIsNew] = useState(false);
  const [mFeatured, setMFeatured] = useState(false);
  const [mError, setMError] = useState<string | null>(null);
  const [mSaving, setMSaving] = useState(false);

  // Walk-in Modal State
  const [showWalkIn, setShowWalkIn] = useState(false);
  const [wiName, setWiName] = useState("");
  const [wiPhone, setWiPhone] = useState("");
  const [wiFulfillment, setWiFulfillment] =
    useState<OrderFulfillment>("Curbside Takeaway");
  const [wiItemId, setWiItemId] = useState(MENU_ITEMS[0].id);
  const [wiQty, setWiQty] = useState(1);
  const [wiNotes, setWiNotes] = useState("");
  const [wiSubmitting, setWiSubmitting] = useState(false);

  const showToast = (msg: string) => {
    setMenuToast(msg);
    setTimeout(() => setMenuToast((prev) => (prev === msg ? null : prev)), 3000);
  };

  // Check existing session on mount
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        const data = await res.json();
        if (data.authenticated) {
          setAuthenticated(true);
          setAdminUser(data.adminId ?? "");
        }
      } finally {
        setAuthChecked(true);
      }
    })();
  }, []);

  const fetchOrders = useCallback(async (isManual = false) => {
    if (isManual) setRefreshing(true);
    try {
      const res = await fetch("/api/orders", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) return;
      const data = await res.json();
      setOrders(data.orders ?? []);
      if (data.stats) setStats(data.stats);
      setNowMs(Date.now());
    } catch {
      // keep existing state on transient error
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  const fetchMenu = useCallback(async () => {
    try {
      const res = await fetch("/api/menu", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.items) && data.items.length > 0) {
        setMenuItems(data.items);
      }
    } catch {
      // ignore transient error
    }
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    setLoading(true);
    fetchOrders();
    fetchMenu();
  }, [authenticated, fetchOrders, fetchMenu]);

  useEffect(() => {
    if (!authenticated || !autoRefresh || activeTab !== "orders") return;
    const timer = setInterval(() => fetchOrders(false), 5000);
    return () => clearInterval(timer);
  }, [authenticated, autoRefresh, activeTab, fetchOrders]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError(null);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          adminId: loginId.trim(),
          password: loginPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Invalid Admin ID or Password.");
        return;
      }
      setAuthenticated(true);
      setAdminUser(data.adminId ?? loginId.trim());
      setLoginPassword("");
    } catch {
      setLoginError("Network error — please try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setOrders([]);
    setAdminUser("");
    setLoginId("");
    setLoginPassword("");
  };

  const updateOrderStatus = async (id: string, status: OrderStatus) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setOrders((prev) => prev.map((o) => (o.id === id ? data.order : o)));
        if (data.stats) setStats(data.stats);
      }
    } finally {
      setBusyId(null);
    }
  };

  const deleteOrder = async (id: string) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/orders/${id}`, { method: "DELETE" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setOrders((prev) => prev.filter((o) => o.id !== id));
        if (data.stats) setStats(data.stats);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleWalkInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wiName.trim()) return;
    const selectedItem =
      menuItems.find((m) => m.id === wiItemId) ?? menuItems[0];

    setWiSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: wiName.trim(),
          customerPhone: wiPhone.trim() || "Walk-in",
          fulfillment: wiFulfillment,
          pickupTime: "ASAP (~10 mins)",
          notes: wiNotes.trim(),
          items: [
            {
              id: selectedItem.id,
              name: selectedItem.name,
              category: selectedItem.category,
              price: selectedItem.price,
              quantity: Math.max(1, wiQty),
              image: selectedItem.image,
            },
          ],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setOrders((prev) => [data.order, ...prev]);
        if (data.stats) setStats(data.stats);
        setShowWalkIn(false);
        setWiName("");
        setWiPhone("");
        setWiQty(1);
        setWiNotes("");
      }
    } finally {
      setWiSubmitting(false);
    }
  };

  // Menu CRUD handlers
  const openAddMenuModal = () => {
    setEditingItem(null);
    setMName("");
    setMCategory("Coffee");
    setMPrice("");
    setMDescription("");
    setMImage("/images/menu-cortado.jpg");
    setMIsNew(true);
    setMFeatured(false);
    setMError(null);
    setShowMenuModal(true);
  };

  const openEditMenuModal = (item: MenuItem) => {
    setEditingItem(item);
    setMName(item.name);
    setMCategory(item.category);
    setMPrice(String(item.price));
    setMDescription(item.description);
    setMImage(item.image);
    setMIsNew(Boolean(item.isNew));
    setMFeatured(Boolean(item.featured));
    setMError(null);
    setShowMenuModal(true);
  };

  const handleSaveMenuItem = async (e: React.FormEvent) => {
    e.preventDefault();
    setMSaving(true);
    setMError(null);
    try {
      const payload = {
        name: mName.trim(),
        category: mCategory,
        price: Number(mPrice),
        description: mDescription.trim(),
        image: mImage.trim() || "/images/menu-cortado.jpg",
        isNew: mIsNew,
        featured: mFeatured,
      };

      const url = editingItem
        ? `/api/menu/${editingItem.id}`
        : "/api/menu";
      const method = editingItem ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setMError(data.error || "Could not save menu item.");
        return;
      }
      if (Array.isArray(data.items)) {
        setMenuItems(data.items);
      }
      setShowMenuModal(false);
      showToast(
        editingItem
          ? `Updated "${payload.name}"`
          : `Added "${payload.name}" to menu`
      );
    } catch {
      setMError("Network error — please try again.");
    } finally {
      setMSaving(false);
    }
  };

  const handleDeleteMenuItem = async (item: MenuItem) => {
    setMenuBusyId(item.id);
    try {
      const res = await fetch(`/api/menu/${item.id}`, { method: "DELETE" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (res.ok && Array.isArray(data.items)) {
        setMenuItems(data.items);
        showToast(`Deleted "${item.name}"`);
      }
    } finally {
      setMenuBusyId(null);
    }
  };

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      if (filterStatus !== "All" && order.status !== filterStatus) return false;
      if (!q) return true;
      const inItems = order.items.some((it) =>
        it.name.toLowerCase().includes(q)
      );
      return (
        order.orderCode.toLowerCase().includes(q) ||
        order.customerName.toLowerCase().includes(q) ||
        order.customerPhone.toLowerCase().includes(q) ||
        order.fulfillment.toLowerCase().includes(q) ||
        inItems
      );
    });
  }, [orders, filterStatus, searchQuery]);

  const filteredMenuItems = useMemo(() => {
    const q = menuSearch.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (menuCategory !== "All" && item.category !== menuCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [menuItems, menuCategory, menuSearch]);

  const tabCount = (tab: "All" | OrderStatus) => {
    if (tab === "All") return stats.total;
    if (tab === "Pending") return stats.pending;
    if (tab === "Brewing") return stats.brewing;
    if (tab === "Ready") return stats.ready;
    if (tab === "Completed") return stats.completed;
    return stats.cancelled;
  };

  if (!authChecked) {
    return (
      <main className="min-h-screen bg-[#173F2D] pt-16 flex items-center justify-center text-[#F7C6D0] font-mono text-sm">
        Checking barista access...
      </main>
    );
  }

  // LOGIN SCREEN
  if (!authenticated) {
    return (
      <main className="min-h-screen bg-[#FAF5EB] pt-16 flex flex-col">
        <section className="relative bg-[#173F2D] text-[#FAF5EB] overflow-hidden">
          <div className="mx-auto max-w-5xl px-6 sm:px-10 py-10 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#F7C6D0]/85">
              Staff Only · Restricted Route
            </p>
            <h1
              style={{ fontFamily: "var(--font-display)" }}
              className="mt-2 text-4xl sm:text-5xl font-bold text-[#F7C6D0]"
            >
              ORDER <span className="text-[#FAF5EB]">ACCESS</span>
            </h1>
          </div>
          <div className="checker-green-pink h-5 w-full" />
        </section>

        <section className="flex-1 flex items-center justify-center px-6 py-16">
          <motion.form
            onSubmit={handleLogin}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md bg-white border-2 border-[#14231B] shadow-[8px_8px_0px_#F7C6D0] overflow-hidden"
          >
            <div className="bg-[#173F2D] px-6 py-5 flex items-center justify-between text-[#F7C6D0]">
              <div className="flex items-center gap-2.5">
                <Lock className="h-5 w-5" />
                <h2
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-xl font-bold"
                >
                  BARISTA LOGIN
                </h2>
              </div>
              <SchmucksSnoopyIcon className="h-8 w-8" />
            </div>

            <div className="p-7 space-y-5">
              <p className="text-xs leading-relaxed text-[#14231B]/75">
                Enter your Schmucks Admin ID and Password to view orders and
                manage the café menu.
              </p>

              <label className="block">
                <span className="font-mono text-[11px] uppercase font-bold tracking-wider text-[#173F2D] mb-1.5 block">
                  Admin ID
                </span>
                <input
                  type="text"
                  required
                  autoComplete="username"
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  placeholder="Enter admin ID"
                  className="w-full border-2 border-[#14231B]/25 bg-[#FAF5EB] px-4 py-3 text-sm font-mono focus:border-[#173F2D] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[11px] uppercase font-bold tracking-wider text-[#173F2D] mb-1.5 block">
                  Password
                </span>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full border-2 border-[#14231B]/25 bg-[#FAF5EB] pl-4 pr-11 py-3 text-sm font-mono focus:border-[#173F2D] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#173F2D]/60 hover:text-[#173F2D] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </label>

              {loginError && (
                <p className="bg-[#C42B2B]/10 border border-[#C42B2B]/40 px-3 py-2 text-xs font-semibold text-[#C42B2B]">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={loggingIn}
                className="h-12 w-full bg-[#173F2D] border-2 border-[#14231B] text-sm font-bold text-[#F7C6D0] shadow-[3px_3px_0px_#F4D35E] hover:bg-[#F7C6D0] hover:text-[#173F2D] transition-colors cursor-pointer disabled:opacity-60"
              >
                {loggingIn ? "Verifying..." : "Unlock Order Desk"}
              </button>
            </div>
          </motion.form>
        </section>
      </main>
    );
  }

  // AUTHENTICATED ADMIN DASHBOARD
  return (
    <main className="min-h-screen bg-[#FAF5EB] pt-16">
      <section className="relative bg-[#173F2D] text-[#FAF5EB] overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 py-10 sm:py-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="inline-flex items-center gap-1.5 bg-[#F7C6D0] text-[#173F2D] font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      autoRefresh
                        ? "bg-[#173F2D] animate-pulse"
                        : "bg-[#173F2D]/40"
                    }`}
                  />
                  {autoRefresh ? "Live Queue" : "Paused"}
                </span>
                <span className="font-mono text-xs text-[#F7C6D0]/80">
                  Signed in as {adminUser || "admin"}
                </span>
              </div>
              <h1
                style={{ fontFamily: "var(--font-display)" }}
                className="text-4xl sm:text-6xl font-bold leading-[0.92] tracking-[-0.02em] text-[#F7C6D0]"
              >
                SCHMUCKS <span className="text-[#FAF5EB]">ADMIN.</span>
              </h1>
              <p className="mt-3 max-w-lg text-sm text-[#FAF5EB]/80">
                Manage incoming coffee orders and update or add menu items live
                across the entire website.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {activeTab === "orders" ? (
                <>
                  <button
                    type="button"
                    onClick={() => setAutoRefresh((v) => !v)}
                    className={`h-11 px-4 border-2 text-xs font-mono font-bold uppercase cursor-pointer transition-colors ${
                      autoRefresh
                        ? "border-[#F7C6D0] text-[#F7C6D0] hover:bg-[#F7C6D0]/15"
                        : "border-[#FAF5EB]/40 text-[#FAF5EB]/70 hover:border-[#FAF5EB]"
                    }`}
                  >
                    Auto-Sync: {autoRefresh ? "ON" : "OFF"}
                  </button>
                  <button
                    type="button"
                    onClick={() => fetchOrders(true)}
                    className="inline-flex h-11 items-center gap-2 border-2 border-[#FAF5EB]/50 px-4 text-xs font-mono font-bold uppercase text-[#FAF5EB] hover:bg-[#FAF5EB] hover:text-[#173F2D] transition-colors cursor-pointer"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
                    />
                    Refresh
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowWalkIn(true)}
                    className="inline-flex h-11 items-center gap-2 bg-[#F7C6D0] border-2 border-[#14231B] px-5 text-xs font-mono font-bold uppercase text-[#173F2D] shadow-[3px_3px_0px_#F4D35E] hover:bg-[#F4D35E] transition-colors cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    Walk-In Order
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={openAddMenuModal}
                  className="inline-flex h-11 items-center gap-2 bg-[#F7C6D0] border-2 border-[#14231B] px-5 text-xs font-mono font-bold uppercase text-[#173F2D] shadow-[3px_3px_0px_#F4D35E] hover:bg-[#F4D35E] transition-colors cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  Add Menu Item
                </button>
              )}

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-11 items-center gap-2 border-2 border-[#F7C6D0]/40 px-4 text-xs font-mono font-bold uppercase text-[#F7C6D0] hover:bg-[#C42B2B] hover:border-[#C42B2B] hover:text-white transition-colors cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            </div>
          </div>

          {/* Primary Workspace Tabs */}
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setActiveTab("orders")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs font-bold uppercase border-2 transition cursor-pointer ${
                activeTab === "orders"
                  ? "bg-[#FAF5EB] text-[#173F2D] border-[#14231B]"
                  : "bg-transparent text-[#FAF5EB]/80 border-[#FAF5EB]/30 hover:border-[#F7C6D0] hover:text-[#F7C6D0]"
              }`}
            >
              <ClipboardList className="h-4 w-4" />
              Orders Queue ({stats.active} active)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("menu")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs font-bold uppercase border-2 transition cursor-pointer ${
                activeTab === "menu"
                  ? "bg-[#FAF5EB] text-[#173F2D] border-[#14231B]"
                  : "bg-transparent text-[#FAF5EB]/80 border-[#FAF5EB]/30 hover:border-[#F7C6D0] hover:text-[#F7C6D0]"
              }`}
            >
              <UtensilsCrossed className="h-4 w-4" />
              Menu Manager ({menuItems.length} items)
            </button>
          </div>
        </div>
        <div className="checker-green-pink h-5 w-full" />
      </section>

      {/* Toast Notification */}
      <AnimatePresence>
        {menuToast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 right-6 z-[90] bg-[#173F2D] text-[#F7C6D0] border-2 border-[#14231B] px-5 py-3 font-mono text-xs font-bold uppercase shadow-[4px_4px_0px_#F4D35E]"
          >
            ✓ {menuToast}
          </motion.div>
        )}
      </AnimatePresence>

      {activeTab === "orders" ? (
        <section className="mx-auto max-w-7xl px-6 sm:px-10 py-10 space-y-8">
          {/* KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white border-2 border-[#14231B] p-5 shadow-[4px_4px_0px_#173F2D]">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#14231B]/60">
                Active Queue
              </p>
              <p
                style={{ fontFamily: "var(--font-display)" }}
                className="mt-2 text-4xl font-bold text-[#173F2D] tabular-nums"
              >
                {stats.active}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#173F2D]/65">
                {stats.pending} pending · {stats.brewing} brewing
              </p>
            </div>

            <div className="bg-[#F4D35E] border-2 border-[#14231B] p-5 shadow-[4px_4px_0px_#14231B]">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#14231B]/75">
                Pending Approval
              </p>
              <p
                style={{ fontFamily: "var(--font-display)" }}
                className="mt-2 text-4xl font-bold text-[#14231B] tabular-nums"
              >
                {stats.pending}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#14231B]/70">
                Waiting to start brew
              </p>
            </div>

            <div className="bg-[#F7C6D0] border-2 border-[#14231B] p-5 shadow-[4px_4px_0px_#173F2D]">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#173F2D]/75">
                Ready for Pickup
              </p>
              <p
                style={{ fontFamily: "var(--font-display)" }}
                className="mt-2 text-4xl font-bold text-[#173F2D] tabular-nums"
              >
                {stats.ready}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#173F2D]/75">
                At L4 counter / table
              </p>
            </div>

            <div className="bg-[#173F2D] border-2 border-[#14231B] p-5 shadow-[4px_4px_0px_#F7C6D0] text-[#FAF5EB]">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#F7C6D0]/80">
                Total Revenue
              </p>
              <p
                style={{ fontFamily: "var(--font-display)" }}
                className="mt-2 text-4xl font-bold text-[#F7C6D0] tabular-nums"
              >
                ₹{stats.revenue.toLocaleString("en-IN")}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#FAF5EB]/70">
                {stats.total - stats.cancelled} valid orders
              </p>
            </div>
          </div>

          {/* Filters & Search Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b-2 border-[#14231B]/15 pb-5">
            <div className="flex flex-wrap gap-2">
              {STATUS_TABS.map((tab) => {
                const active = filterStatus === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilterStatus(tab)}
                    className={`px-3.5 py-2 font-mono text-xs font-bold uppercase border-2 transition cursor-pointer ${
                      active
                        ? "bg-[#173F2D] text-[#F7C6D0] border-[#14231B]"
                        : "bg-white text-[#14231B] border-[#14231B]/20 hover:border-[#173F2D]"
                    }`}
                  >
                    {tab} ({tabCount(tab)})
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative w-full sm:w-72">
                <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#14231B]/45" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search SCH-1001, name, drink..."
                  className="w-full border-2 border-[#14231B]/25 bg-white pl-9 pr-3 py-2 text-xs font-mono focus:border-[#173F2D] focus:outline-none"
                />
              </div>
              <Link
                href="/book-coffee"
                className="hidden sm:inline-flex shrink-0 items-center h-9 px-3 border border-[#173F2D]/30 text-[11px] font-mono font-bold uppercase text-[#173F2D] hover:bg-[#173F2D] hover:text-[#F7C6D0] transition-colors"
              >
                + Book Coffee Page
              </Link>
            </div>
          </div>

          {/* Orders Grid */}
          {loading ? (
            <div className="py-20 text-center font-mono text-sm text-[#173F2D]/70">
              Loading Schmucks order queue...
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="bg-white border-2 border-dashed border-[#14231B]/25 py-16 px-6 text-center space-y-3">
              <div className="flex justify-center">
                <SchmucksSnoopyIcon className="h-12 w-12" />
              </div>
              <h2
                style={{ fontFamily: "var(--font-display)" }}
                className="text-2xl font-bold text-[#173F2D]"
              >
                No orders in this view
              </h2>
              <p className="text-sm text-[#14231B]/65">
                Place a test order from{" "}
                <Link
                  href="/book-coffee"
                  className="underline font-semibold text-[#173F2D]"
                >
                  Book Coffee
                </Link>{" "}
                or tap Walk-In Order above.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredOrders.map((order) => {
                  const badge = STATUS_STYLES[order.status];
                  const isBusy = busyId === order.id;
                  return (
                    <motion.article
                      key={order.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      className={`flex flex-col justify-between bg-white border-2 border-[#14231B] shadow-[4px_4px_0px_#F7C6D0] ${
                        order.status === "Completed" ||
                        order.status === "Cancelled"
                          ? "opacity-80"
                          : ""
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 border-b-2 border-[#14231B]/12 px-5 py-4 bg-[#FAF5EB]">
                          <div>
                            <div className="flex items-center gap-2">
                              <span
                                style={{ fontFamily: "var(--font-display)" }}
                                className="text-xl font-bold text-[#173F2D]"
                              >
                                {order.orderCode}
                              </span>
                              <span className="font-mono text-[10px] text-[#14231B]/55">
                                {formatTimeAgo(order.createdAt, nowMs)}
                              </span>
                            </div>
                            <p className="text-sm font-bold text-[#14231B] mt-0.5">
                              {order.customerName}
                            </p>
                            <p className="font-mono text-[11px] text-[#14231B]/65">
                              {order.customerPhone}
                            </p>
                          </div>

                          <span
                            className={`px-2.5 py-1 border font-mono text-[10px] font-bold uppercase ${badge.bg} ${badge.text} ${badge.border}`}
                          >
                            {order.status}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-2.5 border-b border-[#14231B]/10 font-mono text-[11px] text-[#173F2D]">
                          <span className="font-bold">{order.fulfillment}</span>
                          <span className="inline-flex items-center gap-1 text-[#14231B]/70">
                            <Clock className="h-3 w-3" />
                            {order.pickupTime}
                          </span>
                          {order.tableOrCarNote && (
                            <span className="text-[#14231B]/65">
                              · {order.tableOrCarNote}
                            </span>
                          )}
                        </div>

                        <div className="px-5 py-4 space-y-2">
                          {order.items.map((it, idx) => (
                            <div
                              key={`${it.id}-${idx}`}
                              className="flex items-start justify-between gap-2 text-sm"
                            >
                              <div className="min-w-0">
                                <p className="font-semibold text-[#173F2D] leading-snug">
                                  <span className="font-mono text-xs font-bold mr-1.5 bg-[#FAF5EB] border border-[#14231B]/20 px-1.5 py-0.5">
                                    {it.quantity}×
                                  </span>
                                  {it.name}
                                </p>
                                {it.addOns && it.addOns.length > 0 && (
                                  <p className="font-mono text-[10px] text-[#14231B]/60 mt-0.5 pl-7">
                                    + {it.addOns.join(", ")}
                                  </p>
                                )}
                              </div>
                              <span className="font-mono text-xs font-bold tabular-nums text-[#173F2D] shrink-0">
                                ₹{(it.price + (it.addOnTotal ?? 0)) * it.quantity}
                              </span>
                            </div>
                          ))}

                          {order.notes && (
                            <div className="mt-3 bg-[#F7C6D0]/30 border-l-4 border-[#173F2D] px-3 py-2 text-xs text-[#173F2D]">
                              <span className="font-mono text-[10px] uppercase font-bold block mb-0.5">
                                Note
                              </span>
                              {order.notes}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="border-t-2 border-dashed border-[#14231B]/15 px-5 py-4 space-y-3 bg-[#FAF5EB]/50">
                        <div className="flex items-baseline justify-between">
                          <span className="font-mono text-[11px] uppercase text-[#14231B]/60">
                            Order Total
                          </span>
                          <span className="font-mono text-lg font-bold tabular-nums text-[#173F2D]">
                            ₹{order.subtotal}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {order.status === "Pending" && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => updateOrderStatus(order.id, "Brewing")}
                              className="flex-1 inline-flex h-9 items-center justify-center gap-1.5 bg-[#F7C6D0] border border-[#14231B] text-[11px] font-mono font-bold uppercase text-[#173F2D] hover:bg-[#173F2D] hover:text-[#F7C6D0] transition-colors cursor-pointer disabled:opacity-50"
                            >
                              <Flame className="h-3.5 w-3.5" />
                              Start Brewing
                            </button>
                          )}
                          {order.status === "Brewing" && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => updateOrderStatus(order.id, "Ready")}
                              className="flex-1 inline-flex h-9 items-center justify-center gap-1.5 bg-[#173F2D] border border-[#14231B] text-[11px] font-mono font-bold uppercase text-[#F7C6D0] hover:bg-[#F4D35E] hover:text-[#14231B] transition-colors cursor-pointer disabled:opacity-50"
                            >
                              <Coffee className="h-3.5 w-3.5" />
                              Mark Ready
                            </button>
                          )}
                          {order.status === "Ready" && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                updateOrderStatus(order.id, "Completed")
                              }
                              className="flex-1 inline-flex h-9 items-center justify-center gap-1.5 bg-[#173F2D] border border-[#14231B] text-[11px] font-mono font-bold uppercase text-[#FAF5EB] hover:bg-[#F7C6D0] hover:text-[#173F2D] transition-colors cursor-pointer disabled:opacity-50"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Complete
                            </button>
                          )}

                          {order.status !== "Completed" &&
                            order.status !== "Cancelled" && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() =>
                                  updateOrderStatus(order.id, "Cancelled")
                                }
                                title="Cancel order"
                                className="h-9 px-2.5 border border-[#C42B2B]/40 text-[#C42B2B] hover:bg-[#C42B2B] hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                                aria-label="Cancel order"
                              >
                                <Ban className="h-3.5 w-3.5" />
                              </button>
                            )}

                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => deleteOrder(order.id)}
                            title="Delete ticket"
                            className="h-9 px-2.5 border border-[#14231B]/25 text-[#14231B]/60 hover:bg-[#C42B2B] hover:text-white hover:border-[#C42B2B] transition-colors cursor-pointer disabled:opacity-50"
                            aria-label="Delete order"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </section>
      ) : (
        /* MENU MANAGER TAB */
        <section className="mx-auto max-w-7xl px-6 sm:px-10 py-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b-2 border-[#14231B]/15 pb-5">
            <div className="flex flex-wrap gap-2">
              {(["All", ...MENU_CATEGORIES] as const).map((cat) => {
                const active = menuCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setMenuCategory(cat)}
                    className={`px-3.5 py-2 font-mono text-xs font-bold uppercase border-2 transition cursor-pointer ${
                      active
                        ? "bg-[#173F2D] text-[#F7C6D0] border-[#14231B]"
                        : "bg-white text-[#14231B] border-[#14231B]/20 hover:border-[#173F2D]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#14231B]/45" />
                <input
                  type="text"
                  value={menuSearch}
                  onChange={(e) => setMenuSearch(e.target.value)}
                  placeholder="Search menu items..."
                  className="w-full border-2 border-[#14231B]/25 bg-white pl-9 pr-3 py-2 text-xs font-mono focus:border-[#173F2D] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={openAddMenuModal}
                className="shrink-0 inline-flex h-9 items-center gap-1.5 bg-[#F7C6D0] border-2 border-[#14231B] px-3.5 font-mono text-[11px] font-bold uppercase text-[#173F2D] hover:bg-[#F4D35E] transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Item
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredMenuItems.map((item) => {
              const isBusy = menuBusyId === item.id;
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between bg-white border-2 border-[#14231B] shadow-[4px_4px_0px_#F7C6D0] overflow-hidden"
                >
                  <div className="flex gap-4 p-4">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden border-2 border-[#14231B] bg-[#F7C6D0]/40">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3
                          style={{ fontFamily: "var(--font-display)" }}
                          className="text-lg font-bold leading-tight text-[#173F2D]"
                        >
                          {item.name}
                        </h3>
                        <span className="font-mono text-sm font-bold tabular-nums text-[#173F2D] shrink-0">
                          ₹{item.price}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[10px] uppercase bg-[#FAF5EB] border border-[#14231B]/20 px-1.5 py-0.5 text-[#173F2D]">
                          {item.category}
                        </span>
                        {item.isNew && <SchmucksNewBadge />}
                        {item.featured && (
                          <span className="font-mono text-[9px] uppercase font-bold bg-[#F4D35E] border border-[#14231B] px-1.5 py-0.5 text-[#14231B]">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-xs text-[#14231B]/75 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 border-t-2 border-dashed border-[#14231B]/15 bg-[#FAF5EB] px-4 py-3">
                    <button
                      type="button"
                      onClick={() => openEditMenuModal(item)}
                      disabled={isBusy}
                      className="flex-1 inline-flex h-9 items-center justify-center gap-1.5 bg-[#173F2D] border border-[#14231B] text-[11px] font-mono font-bold uppercase text-[#F7C6D0] hover:bg-[#F7C6D0] hover:text-[#173F2D] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit Item
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteMenuItem(item)}
                      disabled={isBusy}
                      aria-label={`Delete ${item.name}`}
                      className="h-9 px-3 border border-[#C42B2B]/40 text-[#C42B2B] hover:bg-[#C42B2B] hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Add / Edit Menu Item Modal */}
      <AnimatePresence>
        {showMenuModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMenuModal(false)}
              className="fixed inset-0 z-[70] bg-black/50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="fixed left-1/2 top-1/2 z-[80] w-[calc(100%-2rem)] max-w-lg max-h-[90vh] overflow-y-auto -translate-x-1/2 -translate-y-1/2 bg-[#FAF5EB] border-2 border-[#14231B] shadow-[8px_8px_0px_#F7C6D0]"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between bg-[#173F2D] px-6 py-4 text-[#F7C6D0]">
                <h2
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-xl font-bold"
                >
                  {editingItem ? "UPDATE MENU ITEM" : "ADD MENU ITEM"}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowMenuModal(false)}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F7C6D0] text-[#173F2D] cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSaveMenuItem} className="p-6 space-y-4">
                <label className="block">
                  <span className="font-mono text-[10px] uppercase font-bold text-[#173F2D] mb-1 block">
                    Item Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={mName}
                    onChange={(e) => setMName(e.target.value)}
                    placeholder="Iced Pistachio Matcha"
                    className="w-full border border-[#14231B]/25 bg-white px-3 py-2.5 text-sm focus:border-[#173F2D] focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase font-bold text-[#173F2D] mb-1 block">
                      Category *
                    </span>
                    <select
                      value={mCategory}
                      onChange={(e) =>
                        setMCategory(e.target.value as MenuItem["category"])
                      }
                      className="w-full border border-[#14231B]/25 bg-white px-3 py-2.5 text-sm focus:border-[#173F2D] focus:outline-none"
                    >
                      {MENU_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase font-bold text-[#173F2D] mb-1 block">
                      Price (₹) *
                    </span>
                    <input
                      type="number"
                      required
                      min={1}
                      value={mPrice}
                      onChange={(e) => setMPrice(e.target.value)}
                      placeholder="240"
                      className="w-full border border-[#14231B]/25 bg-white px-3 py-2.5 text-sm font-mono focus:border-[#173F2D] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="font-mono text-[10px] uppercase font-bold text-[#173F2D] mb-1 block">
                    Description *
                  </span>
                  <textarea
                    required
                    rows={2}
                    value={mDescription}
                    onChange={(e) => setMDescription(e.target.value)}
                    placeholder="creamy roasted pistachio foam over ceremonial matcha"
                    className="w-full border border-[#14231B]/25 bg-white px-3 py-2 text-sm focus:border-[#173F2D] focus:outline-none"
                  />
                </label>

                <div>
                  <span className="font-mono text-[10px] uppercase font-bold text-[#173F2D] mb-2 block">
                    Choose Photo
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {PRESET_MENU_IMAGES.map((img) => {
                      const active = mImage === img.src;
                      return (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setMImage(img.src)}
                          className={`flex flex-col items-center p-1 border-2 transition cursor-pointer ${
                            active
                              ? "border-[#173F2D] bg-[#F7C6D0]"
                              : "border-[#14231B]/15 bg-white hover:border-[#173F2D]/60"
                          }`}
                        >
                          <div className="relative h-12 w-full overflow-hidden">
                            <Image
                              src={img.src}
                              alt={img.label}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <span className="font-mono text-[9px] text-[#173F2D] mt-1 truncate w-full text-center">
                            {img.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-1">
                  <label className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#173F2D] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={mIsNew}
                      onChange={(e) => setMIsNew(e.target.checked)}
                      className="h-4 w-4 accent-[#173F2D]"
                    />
                    Mark as NEW
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#173F2D] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={mFeatured}
                      onChange={(e) => setMFeatured(e.target.checked)}
                      className="h-4 w-4 accent-[#173F2D]"
                    />
                    Featured Item
                  </label>
                </div>

                {mError && (
                  <p className="bg-[#C42B2B]/10 border border-[#C42B2B]/40 px-3 py-2 text-xs font-semibold text-[#C42B2B]">
                    {mError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={mSaving}
                  className="h-11 w-full bg-[#173F2D] border-2 border-[#14231B] text-sm font-bold text-[#F7C6D0] shadow-[3px_3px_0px_#F4D35E] hover:bg-[#F7C6D0] hover:text-[#173F2D] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {mSaving
                    ? "Saving..."
                    : editingItem
                    ? "Save Changes"
                    : "Add to Menu"}
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Walk-In Order Modal */}
      <AnimatePresence>
        {showWalkIn && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowWalkIn(false)}
              className="fixed inset-0 z-[70] bg-black/50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="fixed left-1/2 top-1/2 z-[80] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 bg-[#FAF5EB] border-2 border-[#14231B] shadow-[8px_8px_0px_#F7C6D0]"
            >
              <div className="flex items-center justify-between bg-[#173F2D] px-6 py-4 text-[#F7C6D0]">
                <h2
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-xl font-bold"
                >
                  NEW WALK-IN ORDER
                </h2>
                <button
                  type="button"
                  onClick={() => setShowWalkIn(false)}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F7C6D0] text-[#173F2D] cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleWalkInSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase font-bold text-[#173F2D] mb-1 block">
                      Customer Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={wiName}
                      onChange={(e) => setWiName(e.target.value)}
                      placeholder="Riya Shah"
                      className="w-full border border-[#14231B]/25 bg-white px-3 py-2 text-sm focus:border-[#173F2D] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase font-bold text-[#173F2D] mb-1 block">
                      Phone
                    </span>
                    <input
                      type="tel"
                      value={wiPhone}
                      onChange={(e) => setWiPhone(e.target.value)}
                      placeholder="Walk-in"
                      className="w-full border border-[#14231B]/25 bg-white px-3 py-2 text-sm focus:border-[#173F2D] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="font-mono text-[10px] uppercase font-bold text-[#173F2D] mb-1 block">
                    Select Drink / Item
                  </span>
                  <select
                    value={wiItemId}
                    onChange={(e) => setWiItemId(e.target.value)}
                    className="w-full border border-[#14231B]/25 bg-white px-3 py-2 text-sm focus:border-[#173F2D] focus:outline-none"
                  >
                    {menuItems.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} — ₹{item.price}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase font-bold text-[#173F2D] mb-1 block">
                      Qty
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={wiQty}
                      onChange={(e) => setWiQty(Number(e.target.value))}
                      className="w-full border border-[#14231B]/25 bg-white px-3 py-2 text-sm font-mono focus:border-[#173F2D] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase font-bold text-[#173F2D] mb-1 block">
                      Mode
                    </span>
                    <select
                      value={wiFulfillment}
                      onChange={(e) =>
                        setWiFulfillment(e.target.value as OrderFulfillment)
                      }
                      className="w-full border border-[#14231B]/25 bg-white px-3 py-2 text-sm focus:border-[#173F2D] focus:outline-none"
                    >
                      <option value="Curbside Takeaway">Curbside</option>
                      <option value="Car Window">Car Window</option>
                      <option value="At the Table">At the Table</option>
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="font-mono text-[10px] uppercase font-bold text-[#173F2D] mb-1 block">
                    Barista Note
                  </span>
                  <input
                    type="text"
                    value={wiNotes}
                    onChange={(e) => setWiNotes(e.target.value)}
                    placeholder="Oat milk, less ice..."
                    className="w-full border border-[#14231B]/25 bg-white px-3 py-2 text-sm focus:border-[#173F2D] focus:outline-none"
                  />
                </label>

                <button
                  type="submit"
                  disabled={wiSubmitting}
                  className="h-11 w-full bg-[#173F2D] border-2 border-[#14231B] text-sm font-bold text-[#F7C6D0] shadow-[3px_3px_0px_#F4D35E] hover:bg-[#F7C6D0] hover:text-[#173F2D] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {wiSubmitting ? "Adding..." : "Add to Live Queue"}
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
