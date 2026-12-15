/* =========================================================
   DATA
   ========================================================= */



const CATEGORIES = [
  { id: "plain-basic-tops", label: "Plain Basic Tops" },
  { id: "striped-shirts", label: "Striped Shirts" },
  { id: "sweatshirts", label: "Sweatshirts" },
  { id: "ring-halter-neck-tops", label: "Ring Halter Neck Tops" },
  { id: "woolen-tops", label: "Woolen Tops" },
  { id: "collar-neck-basic-tops", label: "Collar Neck Basic Tops" },
  { id: "tank-tops", label: "Tank Tops" },
  { id: "long-sleeve-basic-tops", label: "Long Sleeve Basic Tops" },
  { id: "basic-crop-shirts", label: "Basic Crop Shirts" }
];


const OLD_CATEGORIES = [
  { id: "tops", label: "Tops" },
  { id: "girls-tops", label: "Girls Tops" },
  { id: "sleeves", label: "Sleeves" },
  { id: "corporate-wears", label: "Corporate Wears" },
  { id: "basic-tops", label: "Basic Tops" },
  { id: "crop-tops", label: "Crop Tops" }
];

const PROMOS = [
  {
    id: "basics",
    image: "imgp13.jpg",
    alt: "Model wearing a basic top",
    eyebrow: "New in",
    title: "Basic tops,\nevery single day.",
    text: "Soft, simple pieces you’ll reach for first.",
    cta: { label: "Shop now", href: "#categories" }
  },
  {
    id: "corporate",
    image: "imgp14.jpg",
    alt: "Model wearing corporate wear",
    eyebrow: "For work",
    title: "Corporate wears\nthat mean business.",
    text: "Sharp cuts that go from desk to dinner.",
    cta: { label: "Shop now", href: "#categories" }
  },
  {
    id: "sleeves",
    image: "imgp9.jpg",
    alt: "Model wearing a sleeve top",
    eyebrow: "Trending",
    title: "Sleeves with\na little extra.",
    text: "Statement sleeves, effortless style.",
    cta: { label: "Shop now", href: "#categories" }
  }
];

const STORE_NAME = "Priscy’s Closet";
const CURRENCY = "₦";

const WHATSAPP = {
  number: "2348065865710",
  greeting: `Hello ${STORE_NAME}, I’d like to make an enquiry.`
};

// Used on every product page unless a product has its own.
const DEFAULT_SIZES = ["S", "M", "L", "XL"];
const DEFAULT_DESCRIPTION =
  "Soft, comfortable and made to be worn on repeat. Message us on WhatsApp for fabric details, fit advice and availability.";

// While Firebase has no products yet, the store shows the sample products below
// (handy for testing). Set this to false before the store goes live.
const SHOW_SAMPLES_IF_EMPTY = false;

// Sample products. Images: assets/images/product-1.jpg ... product-24.jpg
const SAMPLE_PRODUCTS = [
  { id: "p1",  name: "Basic Ribbed Tee",   price: 7500,  oldPrice: 8000,  category: "basic-tops",      image: "assets/images/product-1.jpg",  topPick: true },
  { id: "p2",  name: "Classic Crop Top",   price: 6500,                    category: "crop-tops",       image: "assets/images/product-2.jpg",  topPick: true },
  { id: "p3",  name: "Corporate Shirt",    price: 12000, oldPrice: 13500, category: "corporate-wears", image: "assets/images/product-3.jpg",  topPick: true },
  { id: "p4",  name: "Puff Sleeve Top",    price: 9000,                    category: "sleeves",         image: "assets/images/product-4.jpg",  topPick: true },
  { id: "p5",  name: "Girls Casual Tee",   price: 5500,  oldPrice: 6000,  category: "girls-tops",      image: "assets/images/product-5.jpg",  topPick: true },
  { id: "p6",  name: "Everyday Tank Top",  price: 4800,                    category: "tops",            image: "assets/images/product-6.jpg",  topPick: true },

  { id: "p7",  name: "Everyday Cotton Tee", price: 6000,                   category: "basic-tops",      image: "assets/images/product-7.jpg" },
  { id: "p8",  name: "Soft Knit Tee",       price: 7000, oldPrice: 7500,   category: "basic-tops",      image: "assets/images/product-8.jpg" },
  { id: "p9",  name: "Classic White Tee",   price: 5500,                   category: "basic-tops",      image: "assets/images/product-9.jpg" },
  { id: "p10", name: "Relaxed Basic Tee",   price: 6500,                   category: "basic-tops",      image: "assets/images/product-10.jpg" },

  { id: "p11", name: "Ribbed Crop Tee",     price: 5800,                   category: "crop-tops",       image: "assets/images/product-11.jpg" },
  { id: "p12", name: "Fitted Crop Top",     price: 6200, oldPrice: 7000,   category: "crop-tops",       image: "assets/images/product-12.jpg" },
  { id: "p13", name: "Cropped Halter Top",  price: 7200,                   category: "crop-tops",       image: "assets/images/product-13.jpg" },

  { id: "p14", name: "Tailored Blouse",     price: 13500,                  category: "corporate-wears", image: "assets/images/product-14.jpg" },
  { id: "p15", name: "Office Wrap Top",     price: 11000, oldPrice: 12000, category: "corporate-wears", image: "assets/images/product-15.jpg" },

  { id: "p16", name: "Bell Sleeve Blouse",  price: 9500,                   category: "sleeves",         image: "assets/images/product-16.jpg" },
  { id: "p17", name: "Long Sleeve Tee",     price: 7800,                   category: "sleeves",         image: "assets/images/product-17.jpg" },
  { id: "p18", name: "Balloon Sleeve Top",  price: 10000, oldPrice: 11000, category: "sleeves",         image: "assets/images/product-18.jpg" },

  { id: "p19", name: "Girls Frill Top",     price: 5000,                   category: "girls-tops",      image: "assets/images/product-19.jpg" },
  { id: "p20", name: "Girls Sweet Tee",     price: 4500, oldPrice: 5000,   category: "girls-tops",      image: "assets/images/product-20.jpg" },
  { id: "p21", name: "Girls Everyday Top",  price: 4800,                   category: "girls-tops",      image: "assets/images/product-21.jpg" },

  { id: "p22", name: "Strappy Top",         price: 4200,                   category: "tops",            image: "assets/images/product-22.jpg" },
  { id: "p23", name: "Tie-Front Top",       price: 6800, oldPrice: 7500,   category: "tops",            image: "assets/images/product-23.jpg" },
  { id: "p24", name: "Square Neck Top",     price: 6000,                   category: "tops",            image: "assets/images/product-24.jpg" }
];

// The products the store is showing right now (filled in from Firebase)
const PRODUCTS = [];

/* =========================================================
   SMALL HELPERS
   ========================================================= */
const SVG_NS = "http://www.w3.org/2000/svg";

const ICONS = {
  prev: "M15 6l-6 6 6 6",
  next: "M9 6l6 6-6 6",
  arrow: "M5 12h14M13 6l6 6-6 6",
  heart: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
  bag: "M6 8h12l-1 12H7zM9 8V6.5a3 3 0 0 1 6 0V8",
  trash: "M5 7h14M10 11v6M14 11v6M6 7l1 12h10l1-12M9 7V5h6v2",
  minus: "M5 12h14",
  plus: "M12 5v14M5 12h14"
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function icon(pathData) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("d", pathData);
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", "1.8");
  path.setAttribute("stroke-linecap", "round");
  path.setAttribute("stroke-linejoin", "round");
  svg.append(path);
  return svg;
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: it just won't be remembered */
  }
}

function formatPrice(amount) {
  return CURRENCY + Number(amount).toLocaleString("en-NG");
}

function categoryLabel(id) {
  return CATEGORIES.find((category) => category.id === id)?.label || "";
}

function productHash(id) {
  return `#product/${id}`;
}

// Photos hosted on Cloudinary get resized and compressed automatically
function imageUrl(src, width) {
  if (!src || !src.includes("res.cloudinary.com") || !src.includes("/upload/")) return src;
  return src.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`);
}

function afterLoad(callback, delay = 0) {
  const run = () => setTimeout(callback, delay);
  if (document.readyState === "complete") run();
  else window.addEventListener("load", run, { once: true });
}

// While the product, cart, profile or dashboard page is open, the page behind it is switched off
function syncOverlayState() {
  const open = [...document.querySelectorAll(".pdp, .cart, .profile, .admin")].some(
    (node) => !node.hidden
  );
  document.body.classList.toggle("overlay-open", open);
  [".menu-btn", "main", ".dock", ".wa-fab"].forEach((selector) => {
    const node = document.querySelector(selector);
    if (node) node.inert = open;
  });
}

/* =========================================================
   TOAST (small message above the bottom nav)
   ========================================================= */
let toastTimer = null;

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = el("div", "toast");
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

/* =========================================================
   FIREBASE (each part loads only when needed, so the store
   still works if the internet is slow or Firebase can't load)
   ========================================================= */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAtK7uT_G1icD6mxC-QsUS8ZMl6F0xLv48",
  authDomain: "priscy-s-closet.firebaseapp.com",
  projectId: "priscy-s-closet",
  storageBucket: "priscy-s-closet.firebasestorage.app",
  messagingSenderId: "1037503651464",
  appId: "1:1037503651464:web:24fee16c200d21982b093d"
};

const FIREBASE_CDN = "https://www.gstatic.com/firebasejs/13.1.0";

function once(factory) {
  let promise = null;
  return () => {
    if (!promise) {
      promise = factory().catch((error) => {
        console.warn("Firebase could not load:", error);
        promise = null; // try again next time
        return null;
      });
    }
    return promise;
  };
}

const getApp = once(async () => {
  const lib = await import(`${FIREBASE_CDN}/firebase-app.js`);
  return lib.initializeApp(FIREBASE_CONFIG);
});

// the product database
const getStoreKit = once(async () => {
  const [app, F] = await Promise.all([getApp(), import(`${FIREBASE_CDN}/firebase-firestore.js`)]);
  return app ? { db: F.getFirestore(app), F } : null;
});

// login
const getAuthKit = once(async () => {
  const [app, A] = await Promise.all([getApp(), import(`${FIREBASE_CDN}/firebase-auth.js`)]);
  return app ? { auth: A.getAuth(app), A } : null;
});

// everything together: { db, F, auth, A }
async function getFirebase() {
  const [store, authKit] = await Promise.all([getStoreKit(), getAuthKit()]);
  return store && authKit ? { ...store, ...authKit } : null;
}

// waits until Firebase knows whether someone is logged in
async function waitForUser() {
  const kit = await getAuthKit();
  if (!kit) return null;
  await kit.auth.authStateReady();
  return kit.auth.currentUser;
}

/* =========================================================
   PRODUCTS (loaded from Firebase)
   ========================================================= */
const PRODUCTS_CACHE_KEY = "priscys-closet:products-cache";

let topPicks = null;
let shop = null;

function normalizeProduct(id, data) {
  const images = Array.isArray(data.images) ? data.images.filter(Boolean) : [];
  return {
    id,
    name: data.name || "Untitled",
    price: Number(data.price) || 0,
    oldPrice: data.oldPrice ? Number(data.oldPrice) : null,
    category: data.category || "tops",
    description: data.description || "",
    sizes: Array.isArray(data.sizes) ? data.sizes : null,
    images,
    image: images[0] || "",
    topPick: Boolean(data.topPick),
    createdAt: data.createdAt?.seconds || 0
  };
}

// straight from Firebase (used by the store and by the dashboard)
async function fetchProducts() {
  const kit = await getStoreKit();
  if (!kit) throw new Error("Firebase is not available");
  const snapshot = await kit.F.getDocs(kit.F.collection(kit.db, "products"));
  const list = snapshot.docs.map((doc) => normalizeProduct(doc.id, doc.data()));
  list.sort((a, b) => b.createdAt - a.createdAt);
  return list;
}

async function loadProducts() {
  try {
    const list = await fetchProducts();
    writeStorage(PRODUCTS_CACHE_KEY, list);
    return list;
  } catch (error) {
    console.warn("Could not load products:", error);
    return readStorage(PRODUCTS_CACHE_KEY, []); // last good copy, if any
  }
}

/* =========================================================
   CATEGORIES (names can be changed in the dashboard)
   ========================================================= */
const CATEGORIES_CACHE_KEY = "priscys-closet:categories-cache";

async function fetchCategories() {
  const kit = await getStoreKit();
  if (!kit) throw new Error("Firebase is not available");
  const snapshot = await kit.F.getDocs(kit.F.collection(kit.db, "categories"));
  return snapshot.docs
    .map((doc) => ({
      id: doc.id,
      label: doc.data().name || doc.id,
      order: Number(doc.data().order) || 0
    }))
    .sort((a, b) => a.order - b.order);
}

// rebuilds the filter buttons in Shop by Category
function renderShopChips() {
  const chipsRoot = document.querySelector("[data-shop-chips]");
  if (!chipsRoot) return;

  const activeId = chipsRoot.querySelector(".chip.is-active")?.dataset.category || "all";
  const defs = [{ id: "all", label: "All" }, ...CATEGORIES];

  chipsRoot.replaceChildren(
    ...defs.map((def) => {
      const chip = el("button", "chip", def.label);
      chip.type = "button";
      chip.dataset.category = def.id;
      const on = def.id === activeId;
      chip.classList.toggle("is-active", on);
      chip.setAttribute("aria-pressed", String(on));
      return chip;
    })
  );

  // if the selected category no longer exists, go back to "All"
  if (!defs.some((def) => def.id === activeId)) {
    chipsRoot.querySelector('[data-category="all"]')?.click();
  }
}

async function refreshCategories() {
  let list = null;
  try {
    list = await fetchCategories();
    writeStorage(CATEGORIES_CACHE_KEY, list);
  } catch (error) {
    console.warn("Could not load categories:", error);
    list = readStorage(CATEGORIES_CACHE_KEY, null);
  }

  // nothing saved yet: keep the built-in categories
  if (!list || !list.length) return;

  CATEGORIES.splice(0, CATEGORIES.length, ...list);
  searchPhrases.splice(0, searchPhrases.length, ...CATEGORIES.map((category) => category.label));
  renderShopChips();
}
async function refreshStore() {
  await refreshCategories();
  let list = await loadProducts();
  list = list.filter((product) => product.image && product.price > 0); // only finished products

// reloads the product list and redraws Top Picks, the shop and the product page

  if (!list.length && SHOW_SAMPLES_IF_EMPTY) list = SAMPLE_PRODUCTS;

  PRODUCTS.splice(0, PRODUCTS.length, ...list);
  topPicks?.update();
  shop?.update();
  document.dispatchEvent(new CustomEvent("products:change"));
}

/* =========================================================
   FAVORITES + CART (saved on this device)
   ========================================================= */
const FAVORITES_KEY = "priscys-closet:favorites";
const CART_KEY = "priscys-closet:cart";

const favorites = new Set(readStorage(FAVORITES_KEY, []));
const cart = readStorage(CART_KEY, []); // [{ id, size, color, qty }]

function createFavButton(product, extraClass = "") {
  const button = el("button", `fav-btn ${extraClass}`.trim());
  button.type = "button";
  button.setAttribute("aria-label", `Save ${product.name} to favorites`);
  button.append(icon(ICONS.heart));

  const sync = () => {
    const on = favorites.has(product.id);
    button.classList.toggle("is-fav", on);
    button.setAttribute("aria-pressed", String(on));
  };
  sync();

  button.addEventListener("click", () => {
    if (favorites.has(product.id)) favorites.delete(product.id);
    else favorites.add(product.id);
    writeStorage(FAVORITES_KEY, [...favorites]);
    document.dispatchEvent(new CustomEvent("favorites:change"));
  });

  // keeps the same product's heart in sync everywhere on the page
  document.addEventListener("favorites:change", sync);

  return button;
}

function cartCount() {
  return cart.reduce((total, line) => total + line.qty, 0);
}

function addToCart(id, { size = null, color = null, qty = 1 } = {}) {
  const line = cart.find(
    (item) => item.id === id && (item.size ?? null) === size && (item.color ?? null) === color
  );
  if (line) line.qty = Math.min(10, line.qty + qty);
  else cart.push({ id, size, color, qty });
  writeStorage(CART_KEY, cart);
  updateCartBadge();
}

function updateCartBadge() {
  const count = cartCount();
  document.querySelectorAll("[data-cart-count]").forEach((badge) => {
    badge.textContent = count > 99 ? "99+" : String(count);
    badge.hidden = count === 0;
  });
}

/* =========================================================
   WHATSAPP
   ========================================================= */
function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(message)}`;
}

// one product (from the product page)
function orderMessage(product, { size, color, qty }) {
  const link = location.protocol.startsWith("http")
    ? `${location.origin}${location.pathname}${productHash(product.id)}`
    : "";

  const lines = [
    `Hello ${STORE_NAME}, I’d like to order:`,
    "",
    `*${product.name}*`,
    size ? `Size: ${size}` : null,
    color ? `Colour: ${color}` : null,
    `Quantity: ${qty}`,
    `Price: ${formatPrice(product.price)} each`,
    `Total: ${formatPrice(product.price * qty)}`,
    "",
    link
  ];

  return lines.filter((line) => line !== null).join("\n").trim();
}

// everything in the cart
function cartOrderMessage(entries, total) {
  const lines = [`Hello ${STORE_NAME}, I’d like to order:`, ""];

  entries.forEach(({ product, size, color, qty }, i) => {
    lines.push(`${i + 1}. *${product.name}*`);
    const detail = [size ? `Size: ${size}` : "", color ? `Colour: ${color}` : ""]
      .filter(Boolean)
      .join(" | ");
    if (detail) lines.push(`   ${detail}`);
    lines.push(`   Qty: ${qty} x ${formatPrice(product.price)} = ${formatPrice(product.price * qty)}`);
    lines.push("");
  });

  lines.push(`Total: ${formatPrice(total)}`);
  return lines.join("\n");
}

function initWhatsApp() {
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    link.href = whatsappLink(WHATSAPP.greeting);
  });
}

/* =========================================================
   HERO SEARCH: typing placeholder
   ========================================================= */
function createTypingPlaceholder(input, phrases, options = {}) {
  const {
    prefix = "Search ",
    typeSpeed = 80,
    deleteSpeed = 40,
    holdTime = 1600,
    gapTime = 350,
    startDelay = 1200
  } = options;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let phraseIndex = 0;
  let charIndex = phrases[0].length; // starts on the full first word
  let deleting = true;
  let timer = null;
  let running = false;

  const render = (text) => { input.placeholder = prefix + text; };
  const schedule = (fn, ms) => { timer = setTimeout(fn, ms); };

  function tick() {
    const word = phrases[phraseIndex];

    if (!deleting) {
      charIndex += 1;
      render(word.slice(0, charIndex));
      if (charIndex === word.length) {
        deleting = true;
        return schedule(tick, holdTime);
      }
      return schedule(tick, typeSpeed);
    }

    charIndex -= 1;
    render(word.slice(0, charIndex));
    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      return schedule(tick, gapTime);
    }
    schedule(tick, deleteSpeed);
  }

  // Reduced motion: just swap words, no typing effect
  function cycleStatic() {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    render(phrases[phraseIndex]);
    schedule(cycleStatic, 2500);
  }

  function start(delay = 0) {
    if (running) return;
    running = true;
    schedule(reduceMotion ? cycleStatic : tick, delay);
  }

  function stop() {
    running = false;
    clearTimeout(timer);
  }

  function resume() {
    if (input.value) return;
    charIndex = 0;
    deleting = false;
    start(400);
  }

  input.addEventListener("focus", () => {
    stop();
    render(phrases[phraseIndex]);
  });
  input.addEventListener("blur", resume);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return stop();
    if (document.activeElement !== input) resume();
  });

  render(phrases[0]);
  start(startDelay);
}

function initSearchBar(form, phrases) {
  const input = form.querySelector(".search-bar__input");
    createTypingPlaceholder(input, phrases, { prefix: "" });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = input.value.trim();

    // Other sections listen for this event
    form.dispatchEvent(
      new CustomEvent("search:submit", { bubbles: true, detail: { query } })
    );

    input.blur();
  });
}

/* =========================================================
   PROMO CAROUSEL
   ========================================================= */
function buildSlide(slide, index, total) {
  const article = el("article", "carousel__slide");
  article.setAttribute("role", "group");
  article.setAttribute("aria-roledescription", "slide");
  article.setAttribute("aria-label", `${index + 1} of ${total}`);

  const img = el("img", "carousel__img");
  img.src = slide.image;
  img.alt = slide.alt || "";
  img.width = 900;
  img.height = 1400;
  img.loading = "lazy";
  img.decoding = "async";

  const scrim = el("div", "carousel__scrim");
  scrim.setAttribute("aria-hidden", "true");

  const content = el("div", "carousel__content");

  const head = el("div", "carousel__head");
  head.append(
  el("p", "carousel__eyebrow", slide.eyebrow),
  el("h2", "carousel__title", slide.title)
);

  const glass = el("div", "carousel__glass");
  glass.append(el("p", "carousel__text", slide.text));

  if (slide.cta) {
    const link = el("a", "carousel__cta", slide.cta.label);
    link.href = slide.cta.href;
    link.append(icon(ICONS.arrow));
    glass.append(link);
  }

  content.append(head, glass);
  article.append(img, scrim, content);
  return article;
}

function arrowButton(direction, label) {
  const button = el("button", `carousel__arrow carousel__arrow--${direction}`);
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.append(icon(ICONS[direction]));
  return button;
}

function createCarousel(root, slides, interval = 2000) {
  if (!slides.length) return;

  const total = slides.length;
  const desktop = window.matchMedia("(min-width: 1024px)");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  root.classList.add("carousel");
  root.setAttribute("role", "region");
  root.setAttribute("aria-roledescription", "carousel");
  root.setAttribute("aria-label", "Promotions");

  const track = el("div", "carousel__track");
  const slideEls = slides.map((slide, i) => buildSlide(slide, i, total));
  track.append(...slideEls);

  const prev = arrowButton("prev", "Previous promotion");
  const next = arrowButton("next", "Next promotion");
  root.append(track, prev, next);

  let index = 0;
  let timer = null;
  let lockUntil = 0;
  const state = { visible: false, interacting: false };

  function setActive(i) {
    index = (i + total) % total;
    slideEls.forEach((slide, k) => slide.classList.toggle("is-active", k === index));
  }

  function goTo(i, smooth = true) {
    setActive(i);
    if (desktop.matches) return; // laptop: all cards visible, only the highlight moves
    lockUntil = performance.now() + 700; // ignore scroll events while animating
    track.scrollTo({
      left: slideEls[index].offsetLeft,
      behavior: smooth && !reduceMotion.matches ? "smooth" : "auto"
    });
  }

  // keep the active slide in sync when the person swipes
  let ticking = false;
  track.addEventListener(
    "scroll",
    () => {
      if (desktop.matches || ticking || performance.now() < lockUntil) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const step = slideEls[1]
          ? slideEls[1].offsetLeft - slideEls[0].offsetLeft
          : track.clientWidth;
        const i = Math.round(track.scrollLeft / step);
        if (i !== index && i >= 0 && i < total) setActive(i);
      });
    },
    { passive: true }
  );

  // autoplay
  function stop() {
    clearInterval(timer);
    timer = null;
  }

  function start() {
    if (timer || reduceMotion.matches || interval <= 0) return;
    timer = setInterval(() => goTo(index + 1), interval);
  }

  function sync() {
    stop();
    if (state.visible && !state.interacting && !document.hidden) start();
  }

  // controls
  prev.addEventListener("click", () => { goTo(index - 1); sync(); });
  next.addEventListener("click", () => { goTo(index + 1); sync(); });

  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") { goTo(index - 1); sync(); }
    if (event.key === "ArrowRight") { goTo(index + 1); sync(); }
  });

  // pause while the person is interacting
  root.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse") return;
    state.interacting = true;
    sync();
  });
  root.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "mouse") return;
    state.interacting = false;
    sync();
  });

  const endTouch = () => { state.interacting = false; sync(); };
  track.addEventListener("touchstart", () => { state.interacting = true; sync(); }, { passive: true });
  track.addEventListener("touchend", endTouch);
  track.addEventListener("touchcancel", endTouch);

  root.addEventListener("focusin", (event) => {
    if (!event.target.matches(":focus-visible")) return; // keyboard focus only
    state.interacting = true;
    sync();
  });
  root.addEventListener("focusout", () => { state.interacting = false; sync(); });

  // only run while on screen and the tab is open
  const observer = new IntersectionObserver(
    (entries) => { state.visible = entries[0].isIntersecting; sync(); },
    { threshold: 0.35 }
  );
  observer.observe(root);
  document.addEventListener("visibilitychange", sync);

  // layout changes
  desktop.addEventListener("change", () => {
    if (desktop.matches) track.scrollLeft = 0;
    else goTo(index, false);
  });
  window.addEventListener("resize", () => {
    if (!desktop.matches) goTo(index, false);
  });

  setActive(0);
}

/* =========================================================
   TOP PICKS
   ========================================================= */
function buildProductCard(product, index) {
  const card = el("article", "pick");
  card.dataset.productId = product.id;
  card.style.setProperty("--i", index);

  const img = el("img", "pick__img");
  if (product.image) img.src = imageUrl(product.image, 500);
  img.alt = product.alt || product.name;
  img.width = 640;
  img.height = 800;
  img.loading = "lazy";
  img.decoding = "async";
  img.addEventListener("error", () => { img.style.visibility = "hidden"; });

  // the whole card opens the product page
  const link = el("a", "pick__link");
  link.href = productHash(product.id);
  link.setAttribute("aria-label", `View ${product.name}`);

  // name tab (top-left notch)
  const tag = el("div", "pick__tag");
  tag.append(el("span", "pick__name", product.name));

  // heart (top-right notch)
  const favWrap = el("div", "pick__fav");
  favWrap.append(createFavButton(product));

  card.append(img, link, tag, favWrap);

  // discount badge
  if (product.oldPrice && product.oldPrice > product.price) {
    const percent = Math.round((1 - product.price / product.oldPrice) * 100);
    card.append(el("p", "pick__badge", `${percent}% OFF`));
  }

  // price bar
  const bar = el("div", "pick__bar");
  bar.append(el("strong", "pick__price", formatPrice(product.price)));
  if (product.oldPrice) bar.append(el("s", "pick__old", formatPrice(product.oldPrice)));
  bar.append(el("span", "pick__cat", categoryLabel(product.category)));
  card.append(bar);

  return card;
}

function createTopPicks(section) {
  const track = section.querySelector("[data-picks-track]");
  const toggle = section.querySelector("[data-picks-toggle]");
  const label = toggle.querySelector("span");

  toggle.addEventListener("click", () => {
    const expanded = section.classList.toggle("is-expanded");
    toggle.setAttribute("aria-expanded", String(expanded));
    label.textContent = expanded ? "Show less" : "See all";

    if (!expanded) {
      track.scrollLeft = 0;
      section.scrollIntoView({ block: "start" });
    }
  });

  function showSkeleton() {
    section.hidden = false;
    track.replaceChildren(...Array.from({ length: 3 }, () => el("div", "pick is-skeleton")));
  }

  function update() {
    // products marked as Top Picks; if none are marked, the newest six
    const flagged = PRODUCTS.filter((product) => product.topPick);
    const picks = (flagged.length ? flagged : PRODUCTS).slice(0, 6);
    section.hidden = picks.length === 0;
    track.replaceChildren(...picks.map((product, i) => buildProductCard(product, i)));
  }

  return { showSkeleton, update };
}

/* =========================================================
   SHOP BY CATEGORY
   ========================================================= */
function buildShopCard(product) {
  const card = el("article", "shop-card");
  card.dataset.productId = product.id;

  // the whole card opens the product page
  const link = el("a", "shop-card__link");
  link.href = productHash(product.id);
  link.setAttribute("aria-label", `View ${product.name}`);

  const media = el("div", "shop-card__media");

  const img = el("img", "shop-card__img");
  if (product.image) img.src = imageUrl(product.image, 500);
  img.alt = product.alt || product.name;
  img.width = 640;
  img.height = 800;
  img.loading = "lazy";
  img.decoding = "async";
  img.addEventListener("error", () => { img.style.visibility = "hidden"; });
  media.append(img);

  if (product.oldPrice && product.oldPrice > product.price) {
    const percent = Math.round((1 - product.price / product.oldPrice) * 100);
    media.append(el("p", "shop-card__badge", `${percent}% OFF`));
  }

  media.append(createFavButton(product, "fav-btn--light"));

  // bag button: opens the product page so a size can be chosen
  const bag = el("a", "shop-card__bag");
  bag.href = productHash(product.id);
  bag.setAttribute("aria-label", `Choose a size for ${product.name}`);
  bag.append(icon(ICONS.bag));
  media.append(bag);

  const body = el("div", "shop-card__body");
  body.append(el("h3", "shop-card__name", product.name));

  const price = el("p", "shop-card__price", formatPrice(product.price));
  if (product.oldPrice) price.append(el("s", "", formatPrice(product.oldPrice)));
  body.append(price);

  card.append(link, media, body);
  return card;
}

function createShop(section) {
  const grid = section.querySelector("[data-shop-grid]");
  const chipsRoot = section.querySelector("[data-shop-chips]");
  const input = section.querySelector(".search-bar__input");
  const empty = section.querySelector("[data-shop-empty]");

  const state = { category: "all", query: "" };
  let cards = new Map();

  const chipDefs = [{ id: "all", label: "All" }, ...CATEGORIES];
  const chipEls = chipDefs.map((def) => {
    const chip = el("button", "chip", def.label);
    chip.type = "button";
    chip.dataset.category = def.id;
    return chip;
  });
  chipsRoot.append(...chipEls);

  function markChip(id) {
        chipsRoot.querySelectorAll(".chip").forEach((chip) => {
      const on = chip.dataset.category === id;
      chip.classList.toggle("is-active", on);
      chip.setAttribute("aria-pressed", String(on));
    });
  }

  function matches(product) {
    if (state.category !== "all" && product.category !== state.category) return false;
    if (!state.query) return true;
    return `${product.name} ${categoryLabel(product.category)}`.toLowerCase().includes(state.query);
  }

  function render() {
    const visible = PRODUCTS.filter(matches);
    visible.forEach((product, i) => {
      const card = cards.get(product.id);
      if (card) card.style.setProperty("--i", Math.min(i, 8));
    });
    grid.replaceChildren(...visible.map((product) => cards.get(product.id)).filter(Boolean));

    empty.textContent = PRODUCTS.length
      ? "No pieces match that yet. Try another word or category."
      : "New pieces are on the way. Check back soon.";
    empty.hidden = visible.length > 0;
  }

  function setCategory(id) {
    state.category = id;
    markChip(id);
    render();
  }

  function setQuery(query) {
    input.value = query;
    state.query = query.trim().toLowerCase();
    render();
  }

  function showSkeleton() {
    empty.hidden = true;
    grid.replaceChildren(...Array.from({ length: 4 }, () => el("div", "shop-card is-skeleton")));
  }

  // called when the product list changes
  function update() {
    cards = new Map(PRODUCTS.map((product) => [product.id, buildShopCard(product)]));
    render();
  }

  chipsRoot.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    setCategory(chip.dataset.category);
    chip.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  });

  input.addEventListener("input", () => {
    state.query = input.value.trim().toLowerCase();
    render();
  });

  markChip("all");

  return { setCategory, setQuery, update, showSkeleton };
}

/* =========================================================
   PRODUCT PAGE
   Opens as a full-screen page at  #product/<id>
   ========================================================= */
function createProductView(root) {
  const $ = (selector) => root.querySelector(selector);

  const scroller = $("[data-pdp-scroll]");
  const track = $("[data-pdp-track]");
  const dots = $("[data-pdp-dots]");
  const favSlot = $("[data-pdp-fav]");
  const backBtn = $("[data-pdp-back]");
  const catEl = $("[data-pdp-cat]");
  const nameEl = $("[data-pdp-name]");
  const priceEl = $("[data-pdp-price]");
  const oldEl = $("[data-pdp-old]");
  const badgeEl = $("[data-pdp-badge]");
  const descEl = $("[data-pdp-desc]");
  const sizesBlock = $("[data-pdp-sizes-block]");
  const sizesRoot = $("[data-pdp-sizes]");
  const sizeHint = $("[data-pdp-size-hint]");
  const colorsBlock = $("[data-pdp-colors-block]");
  const colorsRoot = $("[data-pdp-colors]");
  const colorHint = $("[data-pdp-color-hint]");
  const qtyEl = $("[data-pdp-qty]");
  const totalEl = $("[data-pdp-total]");
  const addBtn = $("[data-pdp-add]");
  const addLabel = addBtn.querySelector("span");
  const waBtn = $("[data-pdp-wa]");

  // reuse the WhatsApp logo from the floating button
  const waLogo = document.querySelector(".wa-fab svg");
  if (waLogo) waBtn.prepend(waLogo.cloneNode(true));

  const baseTitle = document.title;
  const favButtons = new Map();
  const selection = { size: null, color: null, qty: 1 };
  let current = null;
  let openedFromApp = false;

  function optionButton(label) {
    const button = el("button", "opt", label);
    button.type = "button";
    button.dataset.value = label;
    button.setAttribute("aria-pressed", "false");
    return button;
  }

  function update() {
    qtyEl.textContent = String(selection.qty);
    totalEl.textContent = formatPrice(current.price * selection.qty);
    waBtn.href = whatsappLink(orderMessage(current, selection));
  }

  function show(product) {
    current = product;
    selection.size = null;
    selection.color = null;
    selection.qty = 1;

    const sizes = product.sizes || DEFAULT_SIZES;
    const colors = product.colors || [];

    document.title = `${product.name} | ${STORE_NAME}`;
    catEl.textContent = categoryLabel(product.category);
    nameEl.textContent = product.name;
    priceEl.textContent = formatPrice(product.price);

    const hasDiscount = product.oldPrice && product.oldPrice > product.price;
    oldEl.textContent = hasDiscount ? formatPrice(product.oldPrice) : "";
    oldEl.hidden = !hasDiscount;
    badgeEl.textContent = hasDiscount
      ? `${Math.round((1 - product.price / product.oldPrice) * 100)}% OFF`
      : "";

    descEl.textContent = product.description || DEFAULT_DESCRIPTION;

    // gallery
    const images = product.images?.length ? product.images : [product.image];
    track.replaceChildren(
      ...images.map((src, i) => {
        const slide = el("div", "pdp__slide");
        const img = el("img");
        if (src) img.src = imageUrl(src, 1000);
        img.alt = i === 0 ? product.alt || product.name : `${product.name}, photo ${i + 1}`;
        img.width = 800;
        img.height = 1000;
        img.decoding = "async";
        if (i > 0) img.loading = "lazy";
        img.addEventListener("error", () => { img.style.visibility = "hidden"; });
        slide.append(img);
        return slide;
      })
    );
    track.scrollLeft = 0;
    dots.replaceChildren(
      ...(images.length > 1 ? images.map((_, i) => el("span", i === 0 ? "is-active" : "")) : [])
    );

    // sizes + colours
    sizesBlock.hidden = sizes.length === 0;
    sizesRoot.replaceChildren(...sizes.map(optionButton));
    sizeHint.textContent = "Select a size";

    colorsBlock.hidden = colors.length === 0;
    colorsRoot.replaceChildren(
      ...colors.map(({ name, hex }) => {
        const swatch = el("button", "swatch");
        swatch.type = "button";
        swatch.dataset.value = name;
        swatch.style.background = hex;
        swatch.setAttribute("aria-label", name);
        swatch.setAttribute("aria-pressed", "false");
        return swatch;
      })
    );
    colorHint.textContent = "Select a colour";

    // heart
    if (!favButtons.has(product.id)) {
      favButtons.set(product.id, createFavButton(product, "fav-btn--light"));
    }
    favSlot.replaceChildren(favButtons.get(product.id));

    update();

    root.hidden = false;
    syncOverlayState();
    scroller.scrollTop = 0;
    backBtn.focus({ preventScroll: true });
  }

  function hide() {
    if (root.hidden) return;
    root.hidden = true;
    syncOverlayState();
    document.title = baseTitle;
    current = null;
  }

  function route() {
    const match = location.hash.match(/^#product\/(.+)$/);
    const product = match && PRODUCTS.find((p) => p.id === decodeURIComponent(match[1]));
    if (!product) return hide();
    if (current?.id === product.id && !root.hidden) return;
    show(product);
  }

  function goBack() {
    if (openedFromApp) {
      openedFromApp = false;
      history.back();
      return;
    }
    history.replaceState(null, "", location.pathname + location.search);
    hide();
  }

  // remember that the person got here from inside the store
  document.addEventListener("click", (event) => {
    if (event.target.closest('a[href^="#product/"]')) openedFromApp = true;
  });

  backBtn.addEventListener("click", goBack);

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || root.hidden) return;
    if (document.querySelector("dialog[open]")) return;
    goBack();
  });

  // photo dots follow the swipe
  track.addEventListener(
    "scroll",
    () => {
      const index = Math.round(track.scrollLeft / track.clientWidth);
      [...dots.children].forEach((dot, k) => dot.classList.toggle("is-active", k === index));
    },
    { passive: true }
  );

  // size
  sizesRoot.addEventListener("click", (event) => {
    const button = event.target.closest(".opt");
    if (!button) return;
    selection.size = button.dataset.value;
    sizesRoot.querySelectorAll(".opt").forEach((b) => {
      b.setAttribute("aria-pressed", String(b === button));
    });
    sizeHint.textContent = `Size ${selection.size}`;
    update();
  });

  // colour
  colorsRoot.addEventListener("click", (event) => {
    const button = event.target.closest(".swatch");
    if (!button) return;
    selection.color = button.dataset.value;
    colorsRoot.querySelectorAll(".swatch").forEach((b) => {
      b.setAttribute("aria-pressed", String(b === button));
    });
    colorHint.textContent = selection.color;
    update();
  });

  // quantity
  $("[data-pdp-minus]").addEventListener("click", () => {
    selection.qty = Math.max(1, selection.qty - 1);
    update();
  });
  $("[data-pdp-plus]").addEventListener("click", () => {
    selection.qty = Math.min(10, selection.qty + 1);
    update();
  });

  // make sure a size / colour was chosen
  function validate() {
    const needsSize = !sizesBlock.hidden && !selection.size;
    const needsColor = !colorsBlock.hidden && !selection.color;
    const block = needsSize ? sizesBlock : needsColor ? colorsBlock : null;
    if (!block) return true;

    block.classList.remove("is-nudge");
    void block.offsetWidth; // restarts the shake
    block.classList.add("is-nudge");
    block.scrollIntoView({ block: "center", behavior: "smooth" });
    showToast(needsSize ? "Please choose a size first" : "Please choose a colour first");
    return false;
  }

  addBtn.addEventListener("click", () => {
    if (!validate()) return;
    addToCart(current.id, selection);
    showToast(`${current.name} added to cart`);
    addLabel.textContent = "Added ✓";
    setTimeout(() => { addLabel.textContent = "Add to Cart"; }, 1400);
  });

  waBtn.addEventListener("click", (event) => {
    if (!validate()) event.preventDefault();
  });

  window.addEventListener("hashchange", route);
  document.addEventListener("products:change", route); // opens a shared link once products arrive
  route();
}
/* =========================================================
   CART PAGE
   Opens as a full-screen page at  #cart
   ========================================================= */
function createCartView(root) {
  const $ = (selector) => root.querySelector(selector);

  const scroller = $("[data-cart-scroll]");
  const backBtn = $("[data-cart-back]");
  const list = $("[data-cart-list]");
  const emptyEl = $("[data-cart-empty]");
  const summary = $("[data-cart-summary]");
  const bar = $("[data-cart-bar]");
  const itemsEl = $("[data-cart-items]");
  const subtotalEl = $("[data-cart-subtotal]");
  const totalEl = $("[data-cart-total]");
  const barTotalEl = $("[data-cart-bar-total]");
  const orderBtn = $("[data-cart-order]");

  let byId = new Map();
  let openedFromApp = false;

  // reuse the WhatsApp logo from the floating button
  const waLogo = document.querySelector(".wa-fab svg");
  if (waLogo) orderBtn.prepend(waLogo.cloneNode(true));

  function validLines() {
    return cart.filter((line) => byId.has(line.id));
  }

  function refreshTotals() {
    const lines = validLines();
    const items = lines.reduce((sum, line) => sum + line.qty, 0);
    const subtotal = lines.reduce((sum, line) => sum + byId.get(line.id).price * line.qty, 0);

    itemsEl.textContent = String(items);
    subtotalEl.textContent = formatPrice(subtotal);
    totalEl.textContent = formatPrice(subtotal);
    barTotalEl.textContent = formatPrice(subtotal);

    const isEmpty = lines.length === 0;
    list.hidden = isEmpty;
    emptyEl.hidden = !isEmpty;
    summary.hidden = isEmpty;
    bar.hidden = isEmpty;

    if (!isEmpty) {
      const entries = lines.map((line) => ({ ...line, product: byId.get(line.id) }));
      orderBtn.href = whatsappLink(cartOrderMessage(entries, subtotal));
    }
  }

  function save() {
    writeStorage(CART_KEY, cart);
    updateCartBadge();
    refreshTotals();
  }

  function buildLine(line) {
    const product = byId.get(line.id);
    const item = el("li", "cart-item");

    // picture
    const thumb = el("div", "cart-item__thumb");
    const img = el("img");
    if (product.image) img.src = imageUrl(product.image, 200);
    img.alt = "";
    img.width = 160;
    img.height = 200;
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => { img.style.visibility = "hidden"; });
    thumb.append(img);

    // name, price, details
    const price = el("p", "cart-item__price", formatPrice(product.price * line.qty));
    const top = el("div", "cart-item__top");
    top.append(el("h3", "cart-item__name", product.name), price);

    const main = el("div", "cart-item__main");
    main.append(top);

    const detail = [line.size ? `Size ${line.size}` : "", line.color || ""]
      .filter(Boolean)
      .join(" · ");
    if (detail) main.append(el("p", "cart-item__meta", detail));
    main.append(el("span", "cart-item__chip", categoryLabel(product.category)));

    // wishlist
    const wish = el("button", "cart-item__wish");
    wish.type = "button";
    const wishLabel = el("span");
    wish.append(icon(ICONS.heart), wishLabel);

    const syncWish = () => {
      const on = favorites.has(product.id);
      wish.classList.toggle("is-on", on);
      wish.setAttribute("aria-pressed", String(on));
      wishLabel.textContent = on ? "In wishlist" : "Add to wishlist";
    };
    syncWish();

    wish.addEventListener("click", () => {
      if (favorites.has(product.id)) favorites.delete(product.id);
      else favorites.add(product.id);
      writeStorage(FAVORITES_KEY, [...favorites]);
      document.dispatchEvent(new CustomEvent("favorites:change"));
      syncWish();
    });

    // remove
    const remove = el("button", "icon-btn cart-item__remove");
    remove.type = "button";
    remove.setAttribute("aria-label", `Remove ${product.name} from cart`);
    remove.append(icon(ICONS.trash));
    remove.addEventListener("click", () => {
      const index = cart.indexOf(line);
      if (index > -1) cart.splice(index, 1);
      item.classList.add("is-leaving");
      save();
      setTimeout(() => item.remove(), 220);
    });

    // quantity
    const stepper = el("div", "stepper");
    stepper.setAttribute("role", "group");
    stepper.setAttribute("aria-label", `Quantity for ${product.name}`);

    const minus = el("button");
    minus.type = "button";
    minus.setAttribute("aria-label", "Decrease quantity");
    minus.append(icon(ICONS.minus));

    const qty = el("output", "", String(line.qty));

    const plus = el("button");
    plus.type = "button";
    plus.setAttribute("aria-label", "Increase quantity");
    plus.append(icon(ICONS.plus));

    const setQty = (value) => {
      line.qty = Math.min(10, Math.max(1, value));
      qty.textContent = String(line.qty);
      price.textContent = formatPrice(product.price * line.qty);
      save();
    };
    minus.addEventListener("click", () => setQty(line.qty - 1));
    plus.addEventListener("click", () => setQty(line.qty + 1));

    stepper.append(minus, qty, plus);

    const controls = el("div", "cart-item__controls");
    controls.append(remove, stepper);

    const bottom = el("div", "cart-item__bottom");
    bottom.append(wish, controls);

    item.append(thumb, main, bottom);
    return item;
  }

  function show() {
    byId = new Map(PRODUCTS.map((product) => [product.id, product]));

    // drop anything that is no longer in the store (only once products have loaded)
    if (PRODUCTS.length) {
      for (let i = cart.length - 1; i >= 0; i -= 1) {
        if (!byId.has(cart[i].id)) cart.splice(i, 1);
      }
      writeStorage(CART_KEY, cart);
      updateCartBadge();
    }

    list.replaceChildren(...validLines().map(buildLine));
    refreshTotals();

    root.hidden = false;
    syncOverlayState();
    scroller.scrollTop = 0;
    backBtn.focus({ preventScroll: true });
  }

  function hide() {
    if (root.hidden) return;
    root.hidden = true;
    syncOverlayState();
  }

  function route() {
    if (location.hash === "#cart") show();
    else hide();
  }

  function open() {
    openedFromApp = true;
    location.hash = "cart";
  }

  function goBack() {
    if (openedFromApp) {
      openedFromApp = false;
      history.back();
      return;
    }
    history.replaceState(null, "", location.pathname + location.search);
    hide();
  }

  backBtn.addEventListener("click", goBack);

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || root.hidden) return;
    if (document.querySelector("dialog[open]")) return;
    goBack();
  });

  window.addEventListener("hashchange", route);
  route();

  return { open };
}

/* =========================================================
   PROFILE PAGE (sign up, log in, log out)
   Opens as a full-screen page at  #profile
   ========================================================= */
function friendlyAuthError(error) {
  switch (error?.code) {
    case "auth/invalid-email":
      return "That email doesn’t look right.";
    case "auth/missing-password":
      return "Please enter your password.";
    case "auth/weak-password":
      return "Choose a password with at least 6 characters.";
    case "auth/email-already-in-use":
      return "An account with this email already exists. Try logging in.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Email or password is incorrect.";
    case "auth/too-many-requests":
      return "Too many tries. Please wait a little and try again.";
    case "auth/network-request-failed":
      return "No internet connection. Please try again.";
    case "auth/operation-not-allowed":
      return "Email sign-in is not switched on yet in Firebase.";
    default:
      return "Something went wrong. Please try again.";
  }
}

async function saveUserDoc(firebase, user, name) {
  try {
    await firebase.F.setDoc(
      firebase.F.doc(firebase.db, "users", user.uid),
      { name, email: user.email, createdAt: firebase.F.serverTimestamp() },
      { merge: true }
    );
  } catch (error) {
    console.warn("Could not save the profile:", error);
  }
}

function createProfileView(root, { openAdmin }) {
  const $ = (selector) => root.querySelector(selector);

  const scroller = $("[data-profile-scroll]");
  const backBtn = $("[data-profile-back]");
  const guestBox = $("[data-profile-guest]");
  const userBox = $("[data-profile-user]");
  const tabs = [...root.querySelectorAll("[data-auth-tab]")];
  const form = $("[data-auth-form]");
  const nameField = $('[data-field="name"]');
  const nameInput = form.querySelector('[name="name"]');
  const emailInput = form.querySelector('[name="email"]');
  const passwordInput = form.querySelector('[name="password"]');
  const errorEl = $("[data-auth-error]");
  const submitBtn = $("[data-auth-submit]");
  const resetBtn = $("[data-auth-reset]");
  const avatarEl = $("[data-profile-avatar]");
  const nameEl = $("[data-profile-name]");
  const emailEl = $("[data-profile-email]");
  const adminBtn = $("[data-profile-admin]");
  const logoutBtn = $("[data-profile-logout]");

  let mode = "login";
  let busy = false;
  let listening = false;
  let openedFromApp = false;

  function showError(message) {
    errorEl.textContent = message;
    errorEl.hidden = !message;
  }

  function setBusy(on) {
    busy = on;
    submitBtn.disabled = on;
    submitBtn.textContent = on ? "Please wait…" : mode === "signup" ? "Create account" : "Log in";
  }

  function setMode(next) {
    mode = next;
    tabs.forEach((tab) => tab.setAttribute("aria-pressed", String(tab.dataset.authTab === next)));
    nameField.hidden = next !== "signup";
    resetBtn.hidden = next === "signup";
    passwordInput.autocomplete = next === "signup" ? "new-password" : "current-password";
    submitBtn.textContent = next === "signup" ? "Create account" : "Log in";
    showError("");
  }

  // only the owner has an entry in the private "admins" list
  async function checkAdmin(user) {
    adminBtn.hidden = true;
    if (!user) return;
    try {
      const firebase = await getFirebase();
      if (!firebase) return;
      const snap = await firebase.F.getDoc(firebase.F.doc(firebase.db, "admins", user.uid));
      if (firebase.auth.currentUser?.uid === user.uid) adminBtn.hidden = !snap.exists();
    } catch {
      adminBtn.hidden = true;
    }
  }

  function render(user) {
    guestBox.hidden = Boolean(user);
    userBox.hidden = !user;
    if (!user) {
      adminBtn.hidden = true;
      return;
    }

    const name = user.displayName || (user.email || "").split("@")[0] || "Friend";
    nameEl.textContent = name;
    emailEl.textContent = user.email || "";
    avatarEl.textContent = name.charAt(0).toUpperCase();
    checkAdmin(user);
  }

  // loads Firebase and starts listening for log in / log out
  async function connect() {
    const firebase = await getFirebase();
    if (firebase && !listening) {
      listening = true;
      firebase.A.onAuthStateChanged(firebase.auth, render);
    }
    return firebase;
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => setMode(tab.dataset.authTab));
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy) return;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (mode === "signup" && !name) return showError("Please enter your name.");
    if (!email) return showError("Please enter your email.");
    if (!password) return showError("Please enter your password.");

    showError("");
    setBusy(true);

    try {
      const firebase = await connect();
      if (!firebase) {
        showError("Can’t reach the server. Check your internet and try again.");
        return;
      }

      if (mode === "signup") {
        const { user } = await firebase.A.createUserWithEmailAndPassword(firebase.auth, email, password);
        await firebase.A.updateProfile(user, { displayName: name });
        render(user);
        saveUserDoc(firebase, user, name);
        showToast(`Welcome, ${name.split(" ")[0]}!`);
      } else {
        await firebase.A.signInWithEmailAndPassword(firebase.auth, email, password);
        showToast("Welcome back!");
      }

      form.reset();
      setMode("login");
    } catch (error) {
      showError(friendlyAuthError(error));
    } finally {
      setBusy(false);
    }
  });

  resetBtn.addEventListener("click", async () => {
    const email = emailInput.value.trim();
    if (!email) return showError("Type your email above, then tap “Forgot password?”.");

    try {
      const firebase = await connect();
      if (!firebase) return showError("Can’t reach the server. Check your internet and try again.");
      await firebase.A.sendPasswordResetEmail(firebase.auth, email);
      showError("");
      showToast("Password reset email sent. Check your inbox.");
    } catch (error) {
      showError(friendlyAuthError(error));
    }
  });

  logoutBtn.addEventListener("click", async () => {
    const firebase = await connect();
    if (!firebase) return;
    await firebase.A.signOut(firebase.auth);
    showToast("You’re logged out.");
  });

  adminBtn.addEventListener("click", () => openAdmin());

  /* ---- open / close ---- */
  function show() {
    root.hidden = false;
    syncOverlayState();
    scroller.scrollTop = 0;
    backBtn.focus({ preventScroll: true });
    connect();
  }

  function hide() {
    if (root.hidden) return;
    root.hidden = true;
    syncOverlayState();
  }

  function route() {
    if (location.hash === "#profile") show();
    else hide();
  }

  function open() {
    openedFromApp = true;
    location.hash = "profile";
  }

  function goBack() {
    if (openedFromApp) {
      openedFromApp = false;
      history.back();
      return;
    }
    history.replaceState(null, "", location.pathname + location.search);
    hide();
  }

  backBtn.addEventListener("click", goBack);

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || root.hidden) return;
    if (document.querySelector("dialog[open]")) return;
    goBack();
  });

  window.addEventListener("hashchange", route);

  setMode("login");
  render(null);
  route();

  // quietly restore a saved log in a moment after the page has loaded
  afterLoad(connect, 1500);

  return { open };
}
/* =========================================================
   DASHBOARD (owner only)
   Opens at  #admin  and loads admin.js only when needed
   ========================================================= */
let adminLoader = null;

function createAdminLoader(root) {
  const body = root.querySelector("[data-admin-body]");
  const backBtn = root.querySelector("[data-admin-back]");
  let view = null;
  let openedFromApp = false;

  function goBack() {
    if (openedFromApp) {
      openedFromApp = false;
      history.back();
      return;
    }
    history.replaceState(null, "", location.pathname + location.search);
    hide();
  }

  function hide() {
    if (root.hidden) return;
    root.hidden = true;
    syncOverlayState();
    view?.hide();
  }

  async function route() {
    if (location.hash !== "#admin") return hide();

    root.hidden = false;
    syncOverlayState();

    if (!view) {
      try {
        const module = await import("./admin.js");
        view = module.createAdminView(root, {
          el,
          icon,
          ICONS,
          formatPrice,
          showToast,
          imageUrl,
          categoryLabel,
          CATEGORIES,
          DEFAULT_SIZES,
          getFirebase,
          waitForUser,
          fetchProducts,
          refreshStore,
          goBack,
          openProfile: () => { location.hash = "profile"; }
        });
      } catch (error) {
        console.warn("Could not load the dashboard:", error);
        body.replaceChildren(
          el("p", "admin__loading", "Could not load the dashboard. Check your internet and try again.")
        );
        return;
      }
    }

    view.show();
  }

  function open() {
    openedFromApp = true;
    location.hash = "admin";
  }

  backBtn.addEventListener("click", goBack);

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || root.hidden) return;
    if (document.querySelector("dialog[open]")) return;
    goBack();
  });

  window.addEventListener("hashchange", route);
  route();

  return { open };
}

/* =========================================================
   DIALOGS (menu drawer, settings, install help)
   ========================================================= */
function openDialog(dialog) {
  if (!dialog.open) dialog.showModal();
}

function closeDialog(dialog) {
  if (!dialog.open || dialog.classList.contains("is-closing")) return;

  const finish = () => {
    dialog.classList.remove("is-closing");
    if (dialog.open) dialog.close();
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();

  dialog.classList.add("is-closing");
  setTimeout(finish, 280);
}

function wireDialog(dialog) {
  dialog.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", () => closeDialog(dialog));
  });

  // tapping the dark backdrop closes it
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog(dialog);
  });

  // Escape key
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeDialog(dialog);
  });
}

function initMenu() {
  const dialog = document.querySelector("#menu");
  if (!dialog) return;
  wireDialog(dialog);
  document.querySelectorAll("[data-open-menu]").forEach((button) => {
    button.addEventListener("click", () => openDialog(dialog));
  });
}

/* =========================================================
   SETTINGS (appearance + text size)
   ========================================================= */
const THEME_KEY = "priscys-closet:theme";
const TEXT_KEY = "priscys-closet:text-size";

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#141211" : "#e9e9e9");
  document.querySelectorAll("[data-theme-option]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.themeOption === theme));
  });
}

function applyTextSize(size) {
  if (size === "large") document.documentElement.dataset.text = "large";
  else delete document.documentElement.dataset.text;
  document.querySelectorAll("[data-text-option]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.textOption === size));
  });
}

function initSettings() {
  const dialog = document.querySelector("#settings-sheet");
  if (!dialog) return;
  wireDialog(dialog);

  document.querySelectorAll("[data-open-settings]").forEach((button) => {
    button.addEventListener("click", () => openDialog(dialog));
  });

  applyTheme(document.documentElement.dataset.theme || "light");
  applyTextSize(readStorage(TEXT_KEY, "normal"));

  dialog.querySelectorAll("[data-theme-option]").forEach((button) => {
    button.addEventListener("click", () => {
      applyTheme(button.dataset.themeOption);
      writeStorage(THEME_KEY, button.dataset.themeOption);
    });
  });

  dialog.querySelectorAll("[data-text-option]").forEach((button) => {
    button.addEventListener("click", () => {
      applyTextSize(button.dataset.textOption);
      writeStorage(TEXT_KEY, button.dataset.textOption);
    });
  });
}

/* =========================================================
   DOWNLOAD APP (install to home screen)
   ========================================================= */
let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  showToast("App installed. Welcome!");
});

function detectPlatform() {
  const ua = navigator.userAgent;
  const isIos =
    /iphone|ipad|ipod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (isIos) return "ios";
  if (/android/i.test(ua)) return "android";
  return "other";
}

function initInstall() {
  const helpDialog = document.querySelector("#install-sheet");
  if (helpDialog) wireDialog(helpDialog);

  const platform = detectPlatform();

  document.querySelectorAll("[data-install]").forEach((button) => {
    button.addEventListener("click", async () => {
      if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) {
        return showToast("You’re already using the app.");
      }

      // phones that support it show the real install popup
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        return;
      }

      // otherwise, show the steps for this phone
      if (helpDialog) {
        helpDialog.querySelectorAll("[data-platform]").forEach((step) => {
          step.hidden = platform !== "other" && step.dataset.platform !== platform;
        });
        openDialog(helpDialog);
      }
    });
  });
}

/* =========================================================
   BOTTOM NAV
   ========================================================= */
function initDock(cartView, profileView) {
  document.querySelector("[data-nav-cart]")?.addEventListener("click", () => {
    if (cartView) cartView.open();
  });

  document.querySelector("[data-nav-profile]")?.addEventListener("click", () => {
    if (profileView) profileView.open();
  });

  updateCartBadge();
}

/* =========================================================
   START EVERYTHING
   ========================================================= */
const searchPhrases = CATEGORIES.map((category) => category.label);

document.querySelectorAll("[data-search-bar]").forEach((form) => {
  initSearchBar(form, searchPhrases);
});

const promoRoot = document.querySelector("[data-carousel]");
if (promoRoot) createCarousel(promoRoot, PROMOS, 2000);

const picksSection = document.querySelector("#top-picks");
if (picksSection) topPicks = createTopPicks(picksSection);

const shopSection = document.querySelector("#categories");
if (shopSection) shop = createShop(shopSection);

// grey placeholders while the products load
topPicks?.showSkeleton();
shop?.showSkeleton();

// Searching from the hero filters the shop and scrolls down to it
document.addEventListener("search:submit", (event) => {
  if (!event.target.closest(".hero")) return;
  shop?.setCategory("all");
  shop?.setQuery(event.detail.query);
  document.querySelector("#categories")?.scrollIntoView({ behavior: "smooth" });
});

const productRoot = document.querySelector("#product-view");
if (productRoot) createProductView(productRoot);

const cartRoot = document.querySelector("#cart-view");
const cartView = cartRoot ? createCartView(cartRoot) : null;

const adminRoot = document.querySelector("#admin-view");
if (adminRoot) adminLoader = createAdminLoader(adminRoot);

const profileRoot = document.querySelector("#profile-view");
const profileView = profileRoot
  ? createProfileView(profileRoot, { openAdmin: () => adminLoader?.open() })
  : null;

initMenu();
initSettings();
initInstall();
initDock(cartView, profileView);
initWhatsApp();

// load the products from Firebase
refreshStore();

// lets the site install and open offline (needs https)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
