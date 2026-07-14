/* ═══════════════════════════════════════════════
   THE DARLING STUDIO — Firebase-Powered App
   All admin changes are permanent & cloud-saved.
   ═══════════════════════════════════════════════ */

'use strict';

// ── CONFIG ──────────────────────────────────────
const CONFIG = {
  WHATSAPP_NUMBER: '923072381213',
  ADMIN_EMAIL: 'abdulrehman150775@gmail.com',
  OTP_VALIDITY: 10 * 60 * 1000,
  CURRENCY: 'PKR',
  CURRENCY_SYMBOL: 'Rs.',
  // The Node backend added for payments/uploads/email (see /server).
  // Point this at wherever that's deployed. Defaults to localhost for
  // local development against `npm run dev` in /server.
  API_BASE_URL: window._API_BASE_URL || 'http://localhost:4000/api',
};

// ── DEFAULT CATEGORIES (seeded if DB is empty) ──
const DEFAULT_CATEGORIES = [
  { id: 'tank-tops',    name: 'Tank Tops',          icon: '👕', order: 1,  image: 'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=500&q=80' },
  { id: 'crop-tops',    name: 'Crop Tops',          icon: '👚', order: 2,  image: 'https://images.unsplash.com/photo-1583744946564-b52d01a7b321?w=500&q=80' },
  { id: 'office-wear',  name: 'Office Wear',        icon: '💼', order: 3,  image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=500&q=80' },
  { id: 'formal-pants', name: 'Business Formal',    icon: '👔', order: 4,  image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=500&q=80' },
  { id: 't-shirts',     name: 'T-Shirts',           icon: '👕', order: 5,  image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500&q=80' },
  { id: 'skirts',       name: 'Skirts',             icon: '👗', order: 6,  image: 'https://images.unsplash.com/photo-1577900232427-18219b9166a0?w=500&q=80' },
  { id: 'button-down',  name: 'Button Down Shirts', icon: '👔', order: 7,  image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=500&q=80' },
  { id: 'gym-wear',     name: 'Gym & Sports Wear',  icon: '🏃', order: 8,  image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=500&q=80' },
  { id: 'baggy-jeans',  name: 'Baggy Jeans',        icon: '👖', order: 9,  image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80' },
  { id: 'street-fit',   name: 'Street Fit',         icon: '🧥', order: 10, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&q=80' },
  { id: 'hoodies',      name: 'Hoodies',            icon: '🧥', order: 11, image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=500&q=80' },
  { id: 'jackets',      name: 'Jackets',            icon: '🧤', order: 12, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80' },
  { id: 'coord-sets',   name: 'Co-Ord Sets',        icon: '✨', order: 13, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=80' },
  { id: 'oversized',    name: 'Oversized Wear',     icon: '🌸', order: 14, image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500&q=80' },
  { id: 'denim',        name: 'Denim',              icon: '👖', order: 15, image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&q=80' },
  { id: 'casual-wear',  name: 'Casual Wear',        icon: '☀️', order: 16, image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&q=80' },
  { id: 'trend',        name: 'Trend Collection',   icon: '🔥', order: 17, image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500&q=80' },
  { id: 'seasonal',     name: 'Seasonal Collection',icon: '🌺', order: 18, image: 'https://images.unsplash.com/photo-1566206091558-7f218b696731?w=500&q=80' },
  { id: 'accessories',  name: 'Accessories',        icon: '💍', order: 19, image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&q=80' },
  { id: 'loungewear',   name: 'Loungewear',         icon: '🛋️', order: 20, image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=500&q=80' },
];

// ── SEED PRODUCTS ────────────────────────────────
const SEED_PRODUCTS = [
  { sku:'DS-TT-001', name:'Blush Ribbed Tank',      category:'tank-tops',   price:1299, colors:['Blush','White','Black'],      sizes:['XS','S','M','L'],        desc:'Stretchy ribbed fabric, perfect for layering or wearing solo.',  isNew:true,  onSale:false, salePrice:null, views:240, clicks:88,  waist:'Free Size', length:'Cropped', stock:25, imgUrl:'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=400&q=80' },
  { sku:'DS-CT-002', name:'Linen Crop Top',         category:'crop-tops',   price:1599, colors:['Ivory','Sage','Dusty Pink'],  sizes:['S','M','L','XL'],        desc:'Breathable linen crop, relaxed fit with a subtle texture.',      isNew:true,  onSale:false, salePrice:null, views:310, clicks:102, waist:'Free Size', length:'Cropped', stock:18, imgUrl:'https://images.unsplash.com/photo-1583744946564-b52d01a7b321?w=400&q=80' },
  { sku:'DS-OW-003', name:'Executive Blazer Set',   category:'office-wear', price:4999, colors:['Charcoal','Beige','Navy'],    sizes:['S','M','L','XL'],        desc:'Structured blazer set for a polished professional look.',        isNew:false, onSale:true,  salePrice:3799, views:520, clicks:194, waist:'Tailored',  length:'Regular', stock:12, imgUrl:'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=400&q=80' },
  { sku:'DS-FP-004', name:'Wide-Leg Formal Pants',  category:'formal-pants',price:2799, colors:['Black','Camel','Grey'],       sizes:['S','M','L','XL','XXL'],  desc:'High-waist wide-leg trousers with a clean silhouette.',          isNew:false, onSale:false, salePrice:null, views:188, clicks:67,  waist:'High Waist',length:'Full',    stock:20, imgUrl:'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&q=80' },
  { sku:'DS-TS-005', name:'Essential White Tee',    category:'t-shirts',    price:899,  colors:['White','Black','Beige'],      sizes:['XS','S','M','L','XL'],   desc:'Premium cotton tee — the wardrobe essential you need.',          isNew:false, onSale:true,  salePrice:699,  views:450, clicks:201, waist:'Regular',   length:'Regular', stock:40, imgUrl:'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&q=80' },
  { sku:'DS-SK-006', name:'Satin Mini Skirt',       category:'skirts',      price:1899, colors:['Champagne','Black','Wine'],   sizes:['XS','S','M','L'],        desc:'Silky satin mini skirt with a flowy, elegant drape.',            isNew:true,  onSale:false, salePrice:null, views:390, clicks:148, waist:'Elastic',   length:'Mini',    stock:15, imgUrl:'https://images.unsplash.com/photo-1577900232427-18219b9166a0?w=400&q=80' },
  { sku:'DS-BD-007', name:'Classic Oxford Shirt',   category:'button-down', price:2199, colors:['White','Light Blue','Pink'],  sizes:['S','M','L','XL'],        desc:'Crisp cotton oxford button-down, timeless and versatile.',       isNew:false, onSale:false, salePrice:null, views:220, clicks:79,  waist:'Regular',   length:'Regular', stock:22, imgUrl:'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=400&q=80' },
  { sku:'DS-GW-008', name:'Power Seamless Set',     category:'gym-wear',    price:3299, colors:['Charcoal','Coral','Lilac'],   sizes:['XS','S','M','L'],        desc:'High-performance seamless activewear with sculpting fit.',        isNew:true,  onSale:false, salePrice:null, views:600, clicks:265, waist:'Elastic',   length:'Full',    stock:30, imgUrl:'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&q=80' },
  { sku:'DS-BJ-009', name:'90s Baggy Jeans',        category:'baggy-jeans', price:2999, colors:['Light Wash','Dark Wash','Black'],sizes:['26','28','30','32'], desc:'Vintage-inspired baggy denim with a relaxed street vibe.',        isNew:true,  onSale:false, salePrice:null, views:710, clicks:320, waist:'Mid Waist', length:'Full',    stock:17, imgUrl:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&q=80' },
  { sku:'DS-SF-010', name:'Urban Cargo Pants',      category:'street-fit',  price:2599, colors:['Olive','Black','Beige'],      sizes:['S','M','L','XL'],        desc:'Multi-pocket cargo pants with an edgy street aesthetic.',         isNew:false, onSale:true,  salePrice:1999, views:480, clicks:182, waist:'Mid Waist', length:'Full',    stock:14, imgUrl:'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&q=80' },
  { sku:'DS-HD-011', name:'Plush Oversized Hoodie', category:'hoodies',     price:3499, colors:['Mauve','Charcoal','Cream'],   sizes:['S','M','L','XL','XXL'],  desc:'Ultra-soft fleece hoodie for cozy days.',                        isNew:false, onSale:false, salePrice:null, views:550, clicks:230, waist:'Oversized', length:'Long',    stock:35, imgUrl:'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&q=80' },
  { sku:'DS-JK-012', name:'Faux Leather Jacket',    category:'jackets',     price:5999, colors:['Black','Camel'],              sizes:['S','M','L'],             desc:'Edgy faux leather moto jacket — effortlessly cool.',             isNew:true,  onSale:false, salePrice:null, views:420, clicks:175, waist:'Regular',   length:'Short',   stock:8,  imgUrl:'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80' },
  { sku:'DS-CS-013', name:'Linen Co-Ord Set',       category:'coord-sets',  price:4299, colors:['Sand','Dusty Rose','White'],  sizes:['S','M','L','XL'],        desc:'Matching linen top and trouser set, resort-ready.',              isNew:true,  onSale:false, salePrice:null, views:380, clicks:162, waist:'Regular',   length:'Full',    stock:10, imgUrl:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80' },
  { sku:'DS-OS-014', name:'Oversized Graphic Tee',  category:'oversized',   price:1499, colors:['White','Cream','Black'],      sizes:['S','M','L','XL','XXL'],  desc:'Boxy oversized tee with subtle graphic detail.',                 isNew:false, onSale:true,  salePrice:1099, views:340, clicks:128, waist:'Oversized', length:'Long',    stock:28, imgUrl:'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&q=80' },
  { sku:'DS-DN-015', name:'Mom Denim Jacket',       category:'denim',       price:3799, colors:['Light Wash','Dark Wash'],     sizes:['S','M','L','XL'],        desc:'Classic mom-fit denim jacket — a wardrobe staple.',              isNew:false, onSale:false, salePrice:null, views:290, clicks:112, waist:'Regular',   length:'Short',   stock:16, imgUrl:'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80' },
  { sku:'DS-CW-016', name:'Floral Wrap Dress',      category:'casual-wear', price:2299, colors:['Floral Pink','Floral Blue'],  sizes:['XS','S','M','L','XL'],   desc:'Feminine wrap dress with a vibrant floral print.',               isNew:true,  onSale:false, salePrice:null, views:460, clicks:197, waist:'Wrap',     length:'Midi',    stock:22, imgUrl:'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&q=80' },
  { sku:'DS-TR-017', name:'Mesh Trend Top',         category:'trend',       price:1799, colors:['Black','White','Gold'],       sizes:['XS','S','M','L'],        desc:'On-trend mesh overlay top for the bold fashionista.',            isNew:true,  onSale:false, salePrice:null, views:520, clicks:225, waist:'Free Size', length:'Cropped', stock:20, imgUrl:'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&q=80' },
  { sku:'DS-SE-018', name:'Velvet Evening Skirt',   category:'seasonal',    price:3199, colors:['Burgundy','Forest','Black'],  sizes:['XS','S','M','L'],        desc:'Luxurious velvet midi skirt for festive and evening occasions.', isNew:true,  onSale:false, salePrice:null, views:410, clicks:168, waist:'Elastic',   length:'Midi',    stock:12, imgUrl:'https://images.unsplash.com/photo-1566206091558-7f218b696731?w=400&q=80' },
  { sku:'DS-CS-019', name:'Knit Cami Set',          category:'coord-sets',  price:3599, colors:['Oat','Sage','Blush'],         sizes:['S','M','L'],             desc:'Delicate knit cami and shorts set — loungewear elevated.',        isNew:true,  onSale:true,  salePrice:2799, views:395, clicks:158, waist:'Regular',   length:'Short',   stock:15, imgUrl:'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&q=80' },
  { sku:'DS-OW-020', name:'Oversized Blazer',       category:'office-wear', price:5499, colors:['Cream','Black','Plaid'],      sizes:['S','M','L','XL'],        desc:'Oversized power blazer — wear open or belted for two looks.',    isNew:false, onSale:false, salePrice:null, views:310, clicks:121, waist:'Oversized', length:'Long',    stock:9,  imgUrl:'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=400&q=80' },
];

// ── Default brand + badge/inventory flags for demo data (Phase 5/6) ──
const BRANDS = ['Darling Label', 'Studio Basics', 'Rose & Rebel', 'Petal Co.'];

// ── ORDER STATUS PIPELINE (shared by admin + customer tracking) ──
const ORDER_STATUSES = ['pending','confirmed','processing','packed','shipped','delivered','cancelled'];
const ORDER_STATUS_META = {
  pending:   { label: 'Pending',   icon: 'fa-clock',            color: '#e0a800' },
  confirmed: { label: 'Confirmed', icon: 'fa-circle-check',     color: '#3b82f6' },
  processing:{ label: 'Processing',icon: 'fa-gear',             color: '#8b5cf6' },
  packed:    { label: 'Packed',    icon: 'fa-box',               color: '#0ea5a4' },
  shipped:   { label: 'Shipped',   icon: 'fa-truck',             color: '#6366f1' },
  delivered: { label: 'Delivered', icon: 'fa-house-circle-check',color: '#2e7d32' },
  cancelled: { label: 'Cancelled', icon: 'fa-circle-xmark',      color: '#c0392b' },
};

// ── DEFAULT BANNERS (seeded; fully editable from Admin → Banners) ──
const DEFAULT_BANNERS = [
  { bg:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY6Da638dKytXsvW89vAt4b3aZl7EMOSkBoA3ZhdDsaw&s=1600', eyebrow:'✦ New Season Arrivals', title:'Dress Your Best Self', sub:'Curated luxury pieces for the modern woman — crafted to make you unforgettable.', badge:'Shop the Drop', link:'', order:1, active:true },
  { bg:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrs2THk8hLDhgRJvRyLiZkZi_bqo8VLWDFuHW6ioauYQ&s=1600', eyebrow:'✦ Trend Collection 2025', title:'Style That Speaks Volumes', sub:'Bold silhouettes, rich textures — unapologetically, beautifully you.', badge:'Explore Now', link:'', order:2, active:true },
  { bg:'https://hbindustries.pk/cdn/shop/files/20-6_fbd08d35-5410-4686-bc0a-0047a9aad63d.jpg?v=1761302628', eyebrow:'✦ Premium Essentials', title:'The Art of Effortless Fashion', sub:'Timeless wardrobe pieces elevated for every occasion and mood.', badge:'View Collection', link:'', order:3, active:true },
  { bg:'https://i0.wp.com/www.theunstitchd.com/women/wp-content/uploads/2025/01/Blouse-and-Korean-Pants.jpg?fit=735%2C1016&ssl=1', eyebrow:'✦ Weekend Glam', title:'Own Every Room You Enter', sub:'From brunch to evening — our edit has you covered head to toe.', badge:'Discover More', link:'', order:4, active:true },
];
SEED_PRODUCTS.forEach((p, i) => {
  if (p.brand === undefined)      p.brand = BRANDS[i % BRANDS.length];
  if (p.trending === undefined)   p.trending = p.clicks > 200;
  if (p.bestSeller === undefined) p.bestSeller = p.views > 500;
  if (p.comingSoon === undefined) p.comingSoon = false;
  if (p.hotDeal === undefined)    p.hotDeal = false;
  if (p.flashSale === undefined)  p.flashSale = false;
  if (p.featured === undefined)   p.featured = p.views > 450;
  if (p.hidden === undefined)     p.hidden = false;
  if (p.soldCount === undefined)  p.soldCount = Math.round((p.clicks||0) * 0.3);
  if (p.rating === undefined)     p.rating = 0;
  if (p.reviewCount === undefined) p.reviewCount = 0;
});

// ── PLACEHOLDER IMAGES ───────────────────────────
const PLACEHOLDER_IMGS = [
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80',
  'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&q=80',
  'https://images.unsplash.com/photo-1583744946564-b52d01a7b321?w=400&q=80',
  'https://images.unsplash.com/photo-1544441893-675973e31985?w=400&q=80',
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&q=80',
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&q=80',
  'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400&q=80',
  'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&q=80',
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80',
  'https://images.unsplash.com/photo-1566206091558-7f218b696731?w=400&q=80',
  'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400&q=80',
  'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&q=80',
];

// ── UTILITY: product image with deterministic fallback ──
function getProductImg(p) {
  if (p && p.imgUrl) return p.imgUrl;
  const key = (p && (p.sku || p.name)) || 'x';
  let hash = 0;
  for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  return PLACEHOLDER_IMGS[hash % PLACEHOLDER_IMGS.length];
}

// ── UTILITY: color name → swatch color ───────────
const COLOR_MAP = {
  blush:'#F4C2C2', white:'#FFFFFF', black:'#1a1a1a', ivory:'#FFFFF0', sage:'#9CAF88',
  'dusty pink':'#D8A7B1', charcoal:'#36454F', beige:'#F5F5DC', navy:'#1B2A4A',
  camel:'#C19A6B', grey:'#808080', gray:'#808080', champagne:'#F7E7CE', wine:'#722F37',
  'light blue':'#ADD8E6', pink:'#FFB6C1', coral:'#FF7F50', lilac:'#C8A2C8',
  'light wash':'#A7C7E7', 'dark wash':'#2C3E50', olive:'#708238', mauve:'#E0B0FF',
  cream:'#FFFDD0', sand:'#C2B280', 'dusty rose':'#C9A0A6', 'floral pink':'#F8C8DC',
  'floral blue':'#A8C8E8', gold:'#D4AF37', burgundy:'#800020', forest:'#228B22', oat:'#E8DCC8',
};
function colorToHex(name) {
  const key = (name || '').toLowerCase().trim();
  if (COLOR_MAP[key]) return COLOR_MAP[key];
  let hash = 0;
  for (let i = 0; i < key.length; i++) hash = key.charCodeAt(i) + ((hash << 5) - hash);
  return `hsl(${Math.abs(hash) % 360}, 45%, 70%)`;
}

// ── UTILITY: format a Firestore Timestamp or ISO string ──
function formatOrderDate(ts) {
  if (!ts) return '-';
  const d = ts.seconds ? new Date(ts.seconds * 1000) : new Date(ts);
  if (isNaN(d.getTime())) return '-';
  return d.toLocaleDateString('en-US', { day:'2-digit', month:'short', year:'numeric' }) +
    ' ' + d.toLocaleTimeString('en-US', { hour:'2-digit', minute:'2-digit' });
}

// ── PASSWORD HASHING (local/no-backend mode only) ───────────────
// Firebase mode never touches this — Firebase Auth hashes & stores
// passwords server-side. This is only used when running on the
// localStorage fallback, where there is no server at all. It's a
// genuine salted SHA-256 hash (not reversible, unlike the old
// btoa() encoding), which is the strongest guarantee possible
// without a real backend to do server-side hashing/peppering.
function genSalt() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16))).map(b => b.toString(16).padStart(2,'0')).join('');
}
async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(salt + ':' + password);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2,'0')).join('');
}
async function verifyPassword(password, salt, hash) {
  if (!salt || !hash) return false;
  return (await hashPassword(password, salt)) === hash;
}

// ── XSS PROTECTION ───────────────────────────────
// Escapes any string before it's interpolated into innerHTML. Applied to
// every field a shopper can type themselves and that later gets rendered
// back to someone else (product reviews on the public storefront, guest
// checkout details in the admin dashboard) — the actual stored-XSS surface
// in a page that builds its UI with template strings + innerHTML.
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

// ── IN-MEMORY CACHE (synced from Firebase) ───────
let _products = [];
let _categories = [];

// ── FIREBASE DB LAYER ────────────────────────────
const FDB = {
  // ── Helpers ──
  get db()   { return window._FB?.db; },
  get auth() { return window._FB?.auth; },
  col(n)     { return window._FB.collection(this.db, n); },
  ref(c, id) { return window._FB.doc(this.db, c, id); },

  // ── SKU Generator ──
  generateSKU(catId) {
    const pre  = (catId||'XX').substring(0,2).toUpperCase().replace(/[^A-Z]/g,'X');
    const ts   = Date.now().toString(36).toUpperCase().slice(-4);
    const rand = Math.random().toString(36).toUpperCase().slice(-3);
    return `DS-${pre}-${ts}${rand}`;
  },

  // ════════════════════════════════════════════════
  // PRODUCTS
  // ════════════════════════════════════════════════
  async getProducts() {
    const snap = await window._FB.getDocs(this.col('products'));
    _products = snap.docs.map(d => ({ ...d.data(), _docId: d.id }));
    return _products;
  },
  async addProduct(data) {
    const sku  = this.generateSKU(data.category);
    const prod = { ...data, sku, createdAt: new Date().toISOString(), views: 0, clicks: 0 };
    const ref  = await window._FB.addDoc(this.col('products'), prod);
    prod._docId = ref.id;
    _products.push(prod);
    return prod;
  },
  async updateProduct(docId, data) {
    await window._FB.updateDoc(this.ref('products', docId), { ...data, updatedAt: new Date().toISOString() });
    const idx = _products.findIndex(p => p._docId === docId);
    if (idx > -1) _products[idx] = { ..._products[idx], ...data };
  },
  async deleteProduct(docId) {
    await window._FB.deleteDoc(this.ref('products', docId));
    _products = _products.filter(p => p._docId !== docId);
  },
  async trackView(docId) {
    const p = _products.find(x => x._docId === docId);
    if (!p) return; p.views = (p.views||0)+1;
    try { await window._FB.updateDoc(this.ref('products', docId), { views: p.views }); } catch(e) {}
  },
  async trackClick(docId) {
    const p = _products.find(x => x._docId === docId);
    if (!p) return; p.clicks = (p.clicks||0)+1;
    try { await window._FB.updateDoc(this.ref('products', docId), { clicks: p.clicks }); } catch(e) {}
  },

  // ════════════════════════════════════════════════
  // CATEGORIES
  // ════════════════════════════════════════════════
  async getCategories() {
    const snap = await window._FB.getDocs(this.col('categories'));
    _categories = snap.docs.map(d => ({ ...d.data(), _docId: d.id })).sort((a,b)=>(a.order||0)-(b.order||0));
    return _categories;
  },
  async addCategory(data) {
    const ref = await window._FB.addDoc(this.col('categories'), { ...data, createdAt: new Date().toISOString() });
    const cat = { ...data, _docId: ref.id };
    _categories.push(cat); return cat;
  },
  async updateCategory(docId, data) {
    await window._FB.updateDoc(this.ref('categories', docId), data);
    const idx = _categories.findIndex(c => c._docId === docId);
    if (idx > -1) _categories[idx] = { ..._categories[idx], ...data };
  },
  async deleteCategory(docId) {
    await window._FB.deleteDoc(this.ref('categories', docId));
    _categories = _categories.filter(c => c._docId !== docId);
  },

  // ════════════════════════════════════════════════
  // USERS
  // ════════════════════════════════════════════════
  async saveUser(uid, data) {
    await window._FB.setDoc(this.ref('users', uid),
      { ...data, updatedAt: new Date().toISOString() }, { merge: true });
  },
  async getUsers() {
    const snap = await window._FB.getDocs(this.col('users'));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },
  async updateUser(uid, data) {
    await window._FB.updateDoc(this.ref('users', uid),
      { ...data, updatedAt: new Date().toISOString() });
    if (window._currentUser?.id === uid)
      window._currentUser = { ...window._currentUser, ...data };
  },
  async deleteUser(uid) {
    await window._FB.deleteDoc(this.ref('users', uid));
  },

  // ════════════════════════════════════════════════
  // ORDERS
  // ════════════════════════════════════════════════
  async addOrder(data) {
    const ref = await window._FB.addDoc(this.col('orders'), {
      ...data, createdAt: window._FB.serverTimestamp(), status: data.status || 'pending'
    });
    return ref.id;
  },
  async getOrders(userId = null) {
    let q = userId
      ? window._FB.query(this.col('orders'), window._FB.where('userId','==',userId))
      : this.col('orders');
    const snap = await window._FB.getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
      .sort((a,b) => (b.createdAt?.seconds||0) - (a.createdAt?.seconds||0));
  },
  async updateOrderStatus(orderId, status) {
    await window._FB.updateDoc(this.ref('orders', orderId),
      { status, updatedAt: new Date().toISOString() });
  },

  // ════════════════════════════════════════════════
  // CART — stored in Firestore per user (cross-device)
  // ════════════════════════════════════════════════
  async getCart(uid) {
    if (!uid) return [];
    try {
      const snap = await window._FB.getDoc(this.ref('carts', uid));
      return snap.exists() ? (snap.data().items || []) : [];
    } catch(e) { return []; }
  },
  async setCart(uid, items) {
    if (!uid) return;
    await window._FB.setDoc(this.ref('carts', uid),
      { items, updatedAt: new Date().toISOString() }, { merge: false });
  },

  // ════════════════════════════════════════════════
  // WISHLIST — stored in Firestore per user
  // ════════════════════════════════════════════════
  async getWishlist(uid) {
    if (!uid) return [];
    try {
      const snap = await window._FB.getDoc(this.ref('wishlists', uid));
      return snap.exists() ? (snap.data().items || []) : [];
    } catch(e) { return []; }
  },
  async setWishlist(uid, items) {
    if (!uid) return;
    await window._FB.setDoc(this.ref('wishlists', uid),
      { items, updatedAt: new Date().toISOString() }, { merge: false });
  },

  // ════════════════════════════════════════════════
  // REVIEWS
  // ════════════════════════════════════════════════
  async getReviews(pid) {
    const q = window._FB.query(this.col('reviews'), window._FB.where('pid','==',pid));
    const snap = await window._FB.getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
      .sort((a,b) => (b.createdAt?.seconds||0) - (a.createdAt?.seconds||0));
  },
  async getAllReviews() {
    const snap = await window._FB.getDocs(this.col('reviews'));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
      .sort((a,b) => (b.createdAt?.seconds||0) - (a.createdAt?.seconds||0));
  },
  async addReview(data) {
    const ref = await window._FB.addDoc(this.col('reviews'), {
      ...data, status: 'approved', createdAt: window._FB.serverTimestamp()
    });
    return ref.id;
  },
  async setReviewStatus(id, status) {
    await window._FB.updateDoc(this.ref('reviews', id), { status });
  },
  async deleteReview(id) {
    await window._FB.deleteDoc(this.ref('reviews', id));
  },

  // ════════════════════════════════════════════════
  // NEWSLETTER
  // ════════════════════════════════════════════════
  async addNewsletterSignup(email) {
    await window._FB.addDoc(this.col('newsletter'), { email, subscribedAt: new Date().toISOString() });
  },

  // ════════════════════════════════════════════════
  // COUPONS
  // ════════════════════════════════════════════════
  async getCoupons() {
    const snap = await window._FB.getDocs(this.col('coupons'));
    return snap.docs.map(d => ({ ...d.data(), _docId: d.id }));
  },
  async addCoupon(data) {
    const ref = await window._FB.addDoc(this.col('coupons'), { ...data, used: 0, createdAt: new Date().toISOString() });
    return { ...data, _docId: ref.id };
  },
  async updateCoupon(docId, data) {
    await window._FB.updateDoc(this.ref('coupons', docId), data);
  },
  async deleteCoupon(docId) {
    await window._FB.deleteDoc(this.ref('coupons', docId));
  },

  // ════════════════════════════════════════════════
  // BANNERS
  // ════════════════════════════════════════════════
  async getBanners() {
    const snap = await window._FB.getDocs(this.col('banners'));
    return snap.docs.map(d => ({ ...d.data(), _docId: d.id })).sort((a,b)=>(a.order||0)-(b.order||0));
  },
  async addBanner(data) {
    const ref = await window._FB.addDoc(this.col('banners'), { ...data, createdAt: new Date().toISOString() });
    return { ...data, _docId: ref.id };
  },
  async updateBanner(docId, data) {
    await window._FB.updateDoc(this.ref('banners', docId), data);
  },
  async deleteBanner(docId) {
    await window._FB.deleteDoc(this.ref('banners', docId));
  },

  // ════════════════════════════════════════════════
  // BRANDS
  // ════════════════════════════════════════════════
  async getBrands() {
    const snap = await window._FB.getDocs(this.col('brands'));
    return snap.docs.map(d => ({ ...d.data(), _docId: d.id }));
  },
  async addBrand(data) {
    const ref = await window._FB.addDoc(this.col('brands'), { ...data, createdAt: new Date().toISOString() });
    return { ...data, _docId: ref.id };
  },
  async deleteBrand(docId) {
    await window._FB.deleteDoc(this.ref('brands', docId));
  },

  // ════════════════════════════════════════════════
  // REAL-TIME LISTENERS — push admin changes to all users live
  // ════════════════════════════════════════════════
  _unsubscribers: [],
  startRealTimeSync() {
    // Stop any existing listeners first
    this._unsubscribers.forEach(fn => fn());
    this._unsubscribers = [];

    // 1. Products — live updates when admin adds/edits/deletes
    const unsubProducts = window._FB.onSnapshot(this.col('products'), snap => {
      _products = snap.docs.map(d => ({ ...d.data(), _docId: d.id }));
      // Refresh product UI for all users in real time
      Products.render();
      Products.renderCarousel();
      Products.renderNewArrivals();
      Products.renderSale();
      if (Router.current === 'category-page') Products.renderCategoryPage(Products.currentCategory || null);
      console.log('[RT] Products updated from Firestore');
    }, err => console.warn('[RT] Products listener error:', err));
    this._unsubscribers.push(unsubProducts);

    // 2. Categories — live updates
    const unsubCats = window._FB.onSnapshot(this.col('categories'), snap => {
      _categories = snap.docs.map(d => ({ ...d.data(), _docId: d.id }))
        .sort((a,b)=>(a.order||0)-(b.order||0));
      CatUI.render();
      console.log('[RT] Categories updated from Firestore');
    }, err => console.warn('[RT] Categories listener error:', err));
    this._unsubscribers.push(unsubCats);

    // 3. Live order status for logged-in customer
    if (window._currentUser?.id && window._currentUser.role !== 'admin') {
      const uid = window._currentUser.id;
      const q = window._FB.query(this.col('orders'), window._FB.where('userId','==',uid));
      const unsubOrders = window._FB.onSnapshot(q, snap => {
        const orders = snap.docs.map(d => ({ id: d.id, ...d.data() }))
          .sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));
        // If profile orders tab is open, refresh it
        if (document.getElementById('profile-orders-panel')?.classList.contains('active-panel')) {
          Profile.renderOrders(orders);
        }
        // Toast on status change (not on first load)
        if (window._orderSnapshot) {
          orders.forEach(o => {
            const prev = window._orderSnapshot.find(p => p.id === o.id);
            if (prev && prev.status !== o.status) {
              showToast(`Order #${o.id.slice(-6).toUpperCase()} is now "${o.status}" 📦`, 'success');
            }
          });
        }
        window._orderSnapshot = orders;
      }, err => console.warn('[RT] Orders listener error:', err));
      this._unsubscribers.push(unsubOrders);
    }

    // 4. Live cart for logged-in customer (synced across devices)
    if (window._currentUser?.id && window._currentUser.role !== 'admin') {
      const uid = window._currentUser.id;
      const unsubCart = window._FB.onSnapshot(this.ref('carts', uid), snap => {
        if (!snap.exists()) return;
        const remoteItems = snap.data().items || [];
        // Only update local cache — don't trigger a re-save loop
        window._cartCache = remoteItems;
        Cart.updateBadge();
        console.log('[RT] Cart synced from Firestore');
      }, err => console.warn('[RT] Cart listener error:', err));
      this._unsubscribers.push(unsubCart);
    }
  },

  stopRealTimeSync() {
    this._unsubscribers.forEach(fn => fn());
    this._unsubscribers = [];
  },

  // ════════════════════════════════════════════════
  // SEED if DB is empty
  // ════════════════════════════════════════════════
  async seedIfEmpty() {
    const [catSnap, prodSnap] = await Promise.all([
      window._FB.getDocs(this.col('categories')),
      window._FB.getDocs(this.col('products')),
    ]);
    if (catSnap.empty) {
      console.log('[SEED] Adding default categories...');
      for (const cat of DEFAULT_CATEGORIES)
        await window._FB.addDoc(this.col('categories'), cat);
    }
    if (prodSnap.empty) {
      console.log('[SEED] Adding seed products...');
      for (const p of SEED_PRODUCTS)
        await window._FB.addDoc(this.col('products'), { ...p, createdAt: new Date().toISOString() });
    }
    const [bnrSnap, brdSnap] = await Promise.all([
      window._FB.getDocs(this.col('banners')),
      window._FB.getDocs(this.col('brands')),
    ]);
    if (bnrSnap.empty) {
      console.log('[SEED] Adding default banners...');
      for (const b of DEFAULT_BANNERS)
        await window._FB.addDoc(this.col('banners'), { ...b, createdAt: new Date().toISOString() });
    }
    if (brdSnap.empty) {
      console.log('[SEED] Adding default brands...');
      for (const name of BRANDS)
        await window._FB.addDoc(this.col('brands'), { name });
    }
  }
};

// ── LOCAL-ONLY FALLBACK (when Firebase is not configured) ──────────
const LocalDB = {
  getProducts()   { return JSON.parse(localStorage.getItem('ds_products')||'null') || SEED_PRODUCTS.map(p=>({...p,_docId:p.sku})); },
  setProducts(p)  { localStorage.setItem('ds_products', JSON.stringify(p)); },
  getCategories() { return JSON.parse(localStorage.getItem('ds_categories')||'null') || DEFAULT_CATEGORIES.map(c=>({...c,_docId:c.id})); },
  setCategories(c){ localStorage.setItem('ds_categories', JSON.stringify(c)); },
  getUsers()      { return JSON.parse(localStorage.getItem('ds_users')||'[]'); },
  setUsers(u)     { localStorage.setItem('ds_users', JSON.stringify(u)); },
  getCart(uid)    { return JSON.parse(localStorage.getItem(`ds_cart_${uid||'guest'}`)||'[]'); },
  setCart(uid,c)  { localStorage.setItem(`ds_cart_${uid||'guest'}`, JSON.stringify(c)); },
  getOrders(uid)  { const all=JSON.parse(localStorage.getItem('ds_orders')||'[]'); return uid?all.filter(o=>o.userId===uid):all; },
  addOrder(o)     { const orders=this.getOrders(); orders.unshift(o); localStorage.setItem('ds_orders', JSON.stringify(orders)); },
  getWishlist(uid){ return JSON.parse(localStorage.getItem(`ds_wish_${uid||'guest'}`)||'[]'); },
  setWishlist(uid,w){ localStorage.setItem(`ds_wish_${uid||'guest'}`, JSON.stringify(w)); },
  getAllReviews() { return JSON.parse(localStorage.getItem('ds_reviews')||'[]'); },
  getReviews(pid) { return this.getAllReviews().filter(r => r.pid === pid); },
  addReview(data) {
    const reviews = this.getAllReviews();
    const r = { ...data, id: 'rev_'+Date.now(), status: 'approved', createdAt: new Date().toISOString() };
    reviews.unshift(r);
    localStorage.setItem('ds_reviews', JSON.stringify(reviews));
    return r.id;
  },
  setReviewStatus(id, status) {
    const reviews = this.getAllReviews();
    const idx = reviews.findIndex(r => r.id === id);
    if (idx > -1) { reviews[idx].status = status; localStorage.setItem('ds_reviews', JSON.stringify(reviews)); }
  },
  deleteReview(id) {
    const reviews = this.getAllReviews().filter(r => r.id !== id);
    localStorage.setItem('ds_reviews', JSON.stringify(reviews));
  },

  // ── COUPONS ──
  getCoupons() { return JSON.parse(localStorage.getItem('ds_coupons')||'[]'); },
  setCoupons(c) { localStorage.setItem('ds_coupons', JSON.stringify(c)); },
  // ── NEWSLETTER ──
  getNewsletter() { return JSON.parse(localStorage.getItem('ds_newsletter')||'[]'); },
  setNewsletter(n) { localStorage.setItem('ds_newsletter', JSON.stringify(n)); },

  // ── BANNERS ──
  getBanners() { return JSON.parse(localStorage.getItem('ds_banners')||'null'); },
  setBanners(b) { localStorage.setItem('ds_banners', JSON.stringify(b)); },

  // ── BRANDS ──
  getBrands() { return JSON.parse(localStorage.getItem('ds_brands')||'null'); },
  setBrands(b) { localStorage.setItem('ds_brands', JSON.stringify(b)); },
};

function isFirebaseReady() {
  try { return !!(window._FB?.db); } catch(e) { return false; }
}

// ── UNIFIED DB INTERFACE ─────────────────────────────────────────────
const DB = {
  useFirebase: false,

  async init() {
    // Boot instantly from localStorage cache
    _products   = LocalDB.getProducts();
    _categories = LocalDB.getCategories();
    this.useFirebase = false;
    this._backfillLocalCategoryImages();

    if (window._firebaseConfigured) {
      const tryFirebase = async () => {
        for (let i = 0; i < 50; i++) {
          if (window._fbReady && isFirebaseReady()) break;
          await new Promise(r => setTimeout(r, 100));
        }
        if (!isFirebaseReady()) {
          console.warn('[DB] Firebase not ready — using localStorage fallback.');
          return;
        }
        try {
          this.useFirebase = true;
          await FDB.seedIfEmpty();
          await Promise.all([FDB.getProducts(), FDB.getCategories()]);
          // Start real-time listeners — all users see admin changes instantly
          FDB.startRealTimeSync();
          console.log('[DB] ✓ Firebase connected — real-time sync active');
          // Update UI with cloud data
          CatUI.render();
          Products.init();
          const notice = document.getElementById('db-mode-notice');
          if (notice) {
            notice.textContent = '✓ Connected to cloud database — all changes sync in real time.';
            notice.style.color = '#2e7d32';
          }
          // Best-effort: only succeeds when signed in as the admin (Firestore
          // rules block writes from everyone else). Isolated in its own
          // try/catch so a permission error here can NEVER knock the whole
          // session out of Firebase mode for ordinary visitors.
          if (window._FB?.auth?.currentUser?.email === CONFIG.ADMIN_EMAIL) {
            try { await this.backfillCategoryImages(); CatUI.render(); }
            catch (e) { console.warn('[DB] Category image backfill skipped:', e.message); }
          }
        } catch(e) {
          console.warn('[DB] Firebase error — falling back to localStorage:', e.message);
          this.useFirebase = false;
          _products   = LocalDB.getProducts();
          _categories = LocalDB.getCategories();
          this._backfillLocalCategoryImages();
          CatUI.render();
        }
      };
      tryFirebase(); // non-blocking
    } else {
      console.info('[DB] No Firebase config — using localStorage. See SETUP.md to enable cloud sync.');
    }
  },

  // Same idea as backfillCategoryImages() but for pure localStorage mode
  // (no Firebase configured, or Firebase unreachable) — patches the cached
  // categories in-memory and persists them back to localStorage.
  _backfillLocalCategoryImages() {
    let changed = false;
    _categories = _categories.map(cat => {
      const id = cat.id || cat._docId;
      const def = DEFAULT_CATEGORIES.find(d => d.id === id);
      if (!def) return cat;
      const patch = {};
      if (!cat.image) patch.image = def.image;
      if (!cat.icon)  patch.icon  = def.icon;
      if (!Object.keys(patch).length) return cat;
      changed = true;
      return { ...cat, ...patch };
    });
    if (changed) LocalDB.setCategories(_categories);
  },

  // Products
  getProducts() { return _products; },
  // Backfill built-in default images/icons onto any existing category that
  // doesn't have one yet (e.g. categories added before images existed, or
  // added via the admin panel without a picture). Only fills missing values —
  // never touches a category that already has an image, so admin edits are
  // always preserved and still fully editable afterwards.
  async backfillCategoryImages() {
    const jobs = [];
    for (const cat of _categories) {
      const id = cat.id || cat._docId;
      const def = DEFAULT_CATEGORIES.find(d => d.id === id);
      if (!def) continue;
      const patch = {};
      if (!cat.image) patch.image = def.image;
      if (!cat.icon)  patch.icon  = def.icon;
      if (Object.keys(patch).length) jobs.push(this.updateCategory(cat._docId, patch));
    }
    if (jobs.length) {
      await Promise.all(jobs);
      console.log(`[DB] Backfilled built-in images for ${jobs.length} categor${jobs.length===1?'y':'ies'}.`);
    }
  },
  async refreshProducts() {
    if (this.useFirebase) await FDB.getProducts();
    else _products = LocalDB.getProducts();
  },
  async addProduct(data) {
    if (this.useFirebase) return await FDB.addProduct(data);
    const p = { ...data, sku:`DS-${Date.now()}`, _docId:`loc_${Date.now()}`, views:0, clicks:0, createdAt:new Date().toISOString() };
    _products.push(p); LocalDB.setProducts(_products); return p;
  },
  async updateProduct(docId, data) {
    if (this.useFirebase) return await FDB.updateProduct(docId, data);
    const idx = _products.findIndex(p=>p._docId===docId);
    if (idx>-1){ _products[idx]={..._products[idx],...data}; LocalDB.setProducts(_products); }
  },
  async deleteProduct(docId) {
    if (this.useFirebase) return await FDB.deleteProduct(docId);
    _products=_products.filter(p=>p._docId!==docId); LocalDB.setProducts(_products);
  },
  async trackView(docId)  { if(this.useFirebase) FDB.trackView(docId);  else { const p=_products.find(x=>x._docId===docId); if(p){p.views++;LocalDB.setProducts(_products);} } },
  async trackClick(docId) { if(this.useFirebase) FDB.trackClick(docId); else { const p=_products.find(x=>x._docId===docId); if(p){p.clicks++;LocalDB.setProducts(_products);} } },

  // Categories
  getCategories() { return _categories; },
  async addCategory(data) {
    if (this.useFirebase) return await FDB.addCategory(data);
    const c={...data,_docId:`loc_cat_${Date.now()}`,createdAt:new Date().toISOString()};
    _categories.push(c); LocalDB.setCategories(_categories); return c;
  },
  async updateCategory(docId, data) {
    if (this.useFirebase) return await FDB.updateCategory(docId, data);
    const idx=_categories.findIndex(c=>c._docId===docId);
    if(idx>-1){_categories[idx]={..._categories[idx],...data};LocalDB.setCategories(_categories);}
  },
  async deleteCategory(docId) {
    if (this.useFirebase) return await FDB.deleteCategory(docId);
    _categories=_categories.filter(c=>c._docId!==docId); LocalDB.setCategories(_categories);
  },

  // Users
  async saveUser(uid, data) {
    if (this.useFirebase) return await FDB.saveUser(uid, data);
    const users=LocalDB.getUsers(); const idx=users.findIndex(u=>u.id===uid);
    if(idx>-1) users[idx]={...users[idx],...data}; else users.push({id:uid,...data});
    LocalDB.setUsers(users);
  },
  async getUsers() {
    if (this.useFirebase) return await FDB.getUsers();
    return LocalDB.getUsers();
  },
  async updateUser(uid, data) {
    if (this.useFirebase) return await FDB.updateUser(uid, data);
    const users=LocalDB.getUsers(); const idx=users.findIndex(u=>u.id===uid);
    if(idx>-1){ users[idx]={...users[idx],...data}; LocalDB.setUsers(users); }
    if(window._currentUser?.id===uid) window._currentUser={...window._currentUser,...data};
  },
  async deleteUser(uid) {
    if (this.useFirebase) return await FDB.deleteUser(uid);
    LocalDB.setUsers(LocalDB.getUsers().filter(u=>u.id!==uid));
  },

  // Orders
  async addOrder(data) {
    if (this.useFirebase) return await FDB.addOrder(data);
    const o={...data,id:`ord_${Date.now()}`,createdAt:new Date().toISOString()}; LocalDB.addOrder(o); return o.id;
  },
  async getOrders(userId) {
    if (this.useFirebase) return await FDB.getOrders(userId);
    return LocalDB.getOrders(userId);
  },
  async updateOrderStatus(orderId, status) {
    if (this.useFirebase) return await FDB.updateOrderStatus(orderId, status);
    const orders=LocalDB.getOrders();
    const idx=orders.findIndex(o=>o.id===orderId);
    if(idx>-1){ orders[idx].status=status; localStorage.setItem('ds_orders',JSON.stringify(orders)); }
  },

  // ════════════════════════════════════════════════
  // CART — cross-device via Firestore when connected
  // ════════════════════════════════════════════════
  async getCart() {
    const uid = window._currentUser?.id;
    if (this.useFirebase && uid) return await FDB.getCart(uid);
    return LocalDB.getCart(uid);
  },
  async setCart(items) {
    const uid = window._currentUser?.id;
    if (this.useFirebase && uid) { await FDB.setCart(uid, items); window._cartCache = items; return; }
    LocalDB.setCart(uid, items);
  },

  // ════════════════════════════════════════════════
  // WISHLIST — cross-device via Firestore when connected
  // ════════════════════════════════════════════════
  async getWishlist() {
    const uid = window._currentUser?.id;
    if (this.useFirebase && uid) return await FDB.getWishlist(uid);
    return LocalDB.getWishlist(uid);
  },
  async setWishlist(items) {
    const uid = window._currentUser?.id;
    if (this.useFirebase && uid) { await FDB.setWishlist(uid, items); return; }
    LocalDB.setWishlist(uid, items);
  },

  // ════════════════════════════════════════════════
  // REVIEWS
  // ════════════════════════════════════════════════
  async getReviews(pid) {
    if (this.useFirebase) return await FDB.getReviews(pid);
    return LocalDB.getReviews(pid);
  },
  async getAllReviews() {
    if (this.useFirebase) return await FDB.getAllReviews();
    return LocalDB.getAllReviews();
  },
  async addReview(data) {
    let id;
    if (this.useFirebase) id = await FDB.addReview(data);
    else id = LocalDB.addReview(data);
    await this._recomputeRating(data.pid);
    return id;
  },
  async setReviewStatus(id, status, pid) {
    if (this.useFirebase) await FDB.setReviewStatus(id, status);
    else LocalDB.setReviewStatus(id, status);
    if (pid) await this._recomputeRating(pid);
  },
  async deleteReview(id, pid) {
    if (this.useFirebase) await FDB.deleteReview(id);
    else LocalDB.deleteReview(id);
    if (pid) await this._recomputeRating(pid);
  },
  async _recomputeRating(pid) {
    const reviews = (await this.getReviews(pid)).filter(r => r.status !== 'hidden');
    const count = reviews.length;
    const avg = count ? reviews.reduce((s,r) => s + (r.rating||0), 0) / count : 0;
    await this.updateProduct(pid, { rating: Math.round(avg*10)/10, reviewCount: count });
  },

  // ════════════════════════════════════════════════
  // NEWSLETTER
  // ════════════════════════════════════════════════
  async addNewsletterSignup(email) {
    if (this.useFirebase) return await FDB.addNewsletterSignup(email);
    const list = LocalDB.getNewsletter();
    if (list.some(n => n.email === email)) return; // already subscribed
    list.push({ email, subscribedAt: new Date().toISOString() });
    LocalDB.setNewsletter(list);
  },

  // ════════════════════════════════════════════════
  // COUPONS
  // ════════════════════════════════════════════════
  async getCoupons() {
    if (this.useFirebase) return await FDB.getCoupons();
    return LocalDB.getCoupons();
  },
  async addCoupon(data) {
    if (this.useFirebase) return await FDB.addCoupon(data);
    const list = LocalDB.getCoupons();
    const c = { ...data, used: 0, _docId: `loc_cpn_${Date.now()}`, createdAt: new Date().toISOString() };
    list.push(c); LocalDB.setCoupons(list); return c;
  },
  async updateCoupon(docId, data) {
    if (this.useFirebase) return await FDB.updateCoupon(docId, data);
    const list = LocalDB.getCoupons();
    const idx = list.findIndex(c => c._docId === docId);
    if (idx > -1) { list[idx] = { ...list[idx], ...data }; LocalDB.setCoupons(list); }
  },
  async deleteCoupon(docId) {
    if (this.useFirebase) return await FDB.deleteCoupon(docId);
    LocalDB.setCoupons(LocalDB.getCoupons().filter(c => c._docId !== docId));
  },
  async applyCouponUsage(code) {
    const list = await this.getCoupons();
    const c = list.find(x => (x.code||'').toUpperCase() === (code||'').toUpperCase());
    if (c) await this.updateCoupon(c._docId, { used: (c.used||0) + 1 });
  },

  // ════════════════════════════════════════════════
  // BANNERS
  // ════════════════════════════════════════════════
  async getBanners() {
    if (this.useFirebase) return await FDB.getBanners();
    let list = LocalDB.getBanners();
    if (!list) { list = DEFAULT_BANNERS.map((b,i) => ({ ...b, _docId: `loc_bnr_seed_${i}` })); LocalDB.setBanners(list); }
    return list;
  },
  async addBanner(data) {
    if (this.useFirebase) return await FDB.addBanner(data);
    const list = LocalDB.getBanners() || [];
    const b = { ...data, _docId: `loc_bnr_${Date.now()}`, createdAt: new Date().toISOString() };
    list.push(b); LocalDB.setBanners(list); return b;
  },
  async updateBanner(docId, data) {
    if (this.useFirebase) return await FDB.updateBanner(docId, data);
    const list = LocalDB.getBanners() || [];
    const idx = list.findIndex(b => b._docId === docId);
    if (idx > -1) { list[idx] = { ...list[idx], ...data }; LocalDB.setBanners(list); }
  },
  async deleteBanner(docId) {
    if (this.useFirebase) return await FDB.deleteBanner(docId);
    LocalDB.setBanners((LocalDB.getBanners()||[]).filter(b => b._docId !== docId));
  },

  // ════════════════════════════════════════════════
  // BRANDS
  // ════════════════════════════════════════════════
  async getBrands() {
    if (this.useFirebase) return await FDB.getBrands();
    let list = LocalDB.getBrands();
    if (!list) { list = BRANDS.map((name,i) => ({ name, _docId: `loc_brd_seed_${i}` })); LocalDB.setBrands(list); }
    return list;
  },
  async addBrand(data) {
    if (this.useFirebase) return await FDB.addBrand(data);
    const list = LocalDB.getBrands() || [];
    const b = { ...data, _docId: `loc_brd_${Date.now()}` };
    list.push(b); LocalDB.setBrands(list); return b;
  },
  async deleteBrand(docId) {
    if (this.useFirebase) return await FDB.deleteBrand(docId);
    LocalDB.setBrands((LocalDB.getBrands()||[]).filter(b => b._docId !== docId));
  },
};



// ── TOAST ─────────────────────────────────────────
function showToast(msg, type = 'default') {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const icons = { success:'✓', error:'✕', default:'🌸' };
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span class="toast-icon">${icons[type]||'🌸'}</span>${msg}`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

// ── ROUTING ───────────────────────────────────────
const Router = {
  current: null,
  go(page) {
    document.querySelectorAll('.page, .main-website').forEach(p => p.classList.remove('active'));
    const el = document.getElementById(page);
    if (el) { el.classList.add('active'); this.current = page; }
    window.scrollTo(0, 0);
  }
};

// ── AUTH ──────────────────────────────────────────
// Admin credentials (never shown in UI — embedded in code only)
const ADMIN_CREDS = {
  email:    'abdulrehman150775@gmail.com',
  password: '197542301',
  otp:      'S@h@#2'
};

const Auth = {
  init() {
    this.bindSignup();
    this.bindSignin();
    this.initOtpInputs();
  },

  // ── Password visibility toggle ──
  togglePw(inputId, btn) {
    const inp = document.getElementById(inputId);
    if (!inp) return;
    const isHidden = inp.type === 'password';
    inp.type = isHidden ? 'text' : 'password';
    btn.innerHTML = isHidden ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
  },

  // ── OTP input UX: auto-advance, backspace ──
  initOtpInputs() {
    const container = document.getElementById('si-otp-inputs');
    if (!container) return;
    const inputs = container.querySelectorAll('.otp-input');
    inputs.forEach((inp, i) => {
      inp.addEventListener('input', () => {
        inp.value = inp.value.slice(-1);
        if (inp.value && i < inputs.length - 1) inputs[i+1].focus();
        // check auto-submit when all filled
        const all = [...inputs].map(x=>x.value).join('');
        if (all.length === inputs.length) this._checkAdminOTPComplete(inputs);
      });
      inp.addEventListener('keydown', e => {
        if (e.key === 'Backspace' && !inp.value && i > 0) inputs[i-1].focus();
      });
      inp.addEventListener('paste', e => {
        e.preventDefault();
        const text = (e.clipboardData || window.clipboardData).getData('text').trim();
        [...text].slice(0, inputs.length).forEach((ch, idx) => {
          if (inputs[idx]) inputs[idx].value = ch;
        });
        inputs[Math.min(text.length, inputs.length-1)].focus();
      });
    });
  },

  _checkAdminOTPComplete(inputs) {
    // Optional: auto-verify when fully typed
  },

  // ── SIGN UP ──
  bindSignup() {
    const form = document.getElementById('signup-form');
    if (!form) return;
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!this.validateSignup()) return;

      const email    = document.getElementById('su-email').value.trim().toLowerCase();
      const password = document.getElementById('su-password').value;
      const username = document.getElementById('su-username').value.trim();
      const fullName = document.getElementById('su-fullname').value.trim();
      const phone    = document.getElementById('su-phone').value.trim();
      const address  = document.getElementById('su-address').value.trim();
      const errEl    = document.getElementById('su-error');
      errEl.classList.remove('show');

      // Block admin email from registering as customer
      if (email === ADMIN_CREDS.email) {
        errEl.textContent = 'This email is reserved.';
        errEl.classList.add('show');
        return;
      }

      try {
        if (DB.useFirebase) {
          const cred = await window._FB.createUserWithEmailAndPassword(window._FB.auth, email, password);
          window._FB.sendEmailVerification(cred.user).catch(() => {}); // best-effort, non-blocking
          const userData = { username, fullName, email, phone, address, joinedAt: new Date().toISOString(), role: 'customer' };
          await DB.saveUser(cred.user.uid, userData);
          window._currentUser = { id: cred.user.uid, ...userData };
          App._saveSession(window._currentUser);
          showToast('Account created! Welcome 🌸', 'success');
          Email.sendWelcome(fullName).catch(() => {}); // best-effort, non-blocking — see Email module
          setTimeout(() => App.launchMain(), 600);
        } else {
          const users = LocalDB.getUsers();
          if (users.find(u => u.username === username)) { errEl.textContent='Username already taken.'; errEl.classList.add('show'); return; }
          if (users.find(u => u.email === email))       { errEl.textContent='Email already registered.'; errEl.classList.add('show'); return; }
          const uid = 'u_' + Date.now();
          const salt = genSalt();
          const passwordHash = await hashPassword(password, salt);
          const userData = { id: uid, username, fullName, email, passwordHash, passwordSalt: salt, phone, address, joinedAt: new Date().toISOString(), role: 'customer' };
          users.push(userData);
          LocalDB.setUsers(users);
          window._currentUser = userData;
          App._saveSession(userData);
          showToast('Account created! Welcome 🌸', 'success');
          setTimeout(() => App.launchMain(), 600);
        }
      } catch(err) {
        errEl.textContent = this.parseError(err.code || err.message);
        errEl.classList.add('show');
      }
    });
  },

  validateSignup() {
    let valid = true;
    const fields = [
      ['su-username', v => v.length >= 3,  'Min 3 characters'],
      ['su-fullname', v => v.length >= 2,  'Enter your full name'],
      ['su-email',    v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Valid email required'],
      ['su-password', v => v.length >= 6,  'Min 6 characters'],
      ['su-confirm',  v => v === document.getElementById('su-password').value, 'Passwords do not match'],
    ];
    fields.forEach(([id, test, msg]) => {
      const inp = document.getElementById(id);
      const err = document.getElementById(id + '-err');
      const val = inp.value.trim();
      if (!test(val)) {
        inp.classList.add('error');
        if (err) { err.textContent = msg; err.classList.add('show'); }
        valid = false;
      } else {
        inp.classList.remove('error');
        if (err) err.classList.remove('show');
      }
    });
    return valid;
  },

  // ── SIGN IN (unified: admin gets OTP step, customer goes straight in) ──
  bindSignin() {
    const form = document.getElementById('signin-form');
    if (!form) return;
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const email    = document.getElementById('si-email').value.trim().toLowerCase();
      const password = document.getElementById('si-password').value;
      const errEl    = document.getElementById('si-error');
      errEl.classList.remove('show');

      // ── ADMIN PATH: correct email + correct password → show OTP step ──
      if (email === ADMIN_CREDS.email.toLowerCase() && password === ADMIN_CREDS.password) {
        this.showOTPStep();
        return;
      }

      // ── WRONG admin email with wrong password or partial match → treat as customer ──
      // If someone enters admin email but wrong password → reject with generic error
      if (email === ADMIN_CREDS.email.toLowerCase() && password !== ADMIN_CREDS.password) {
        errEl.textContent = 'Invalid email or password.';
        errEl.classList.add('show');
        return;
      }

      // ── CUSTOMER PATH ──
      const remember = document.getElementById('si-remember')?.checked !== false;
      try {
        if (DB.useFirebase) {
          await window._FB.setPersistence(window._FB.auth,
            remember ? window._FB.browserLocalPersistence : window._FB.browserSessionPersistence);
          await window._FB.signInWithEmailAndPassword(window._FB.auth, email, password);
          // onAuthStateChanged will call launchMain
        } else {
          const users = LocalDB.getUsers();
          const user = users.find(u => u.email === email);
          if (!user) throw new Error('Invalid credentials');
          let ok = false;
          if (user.passwordHash) {
            ok = await verifyPassword(password, user.passwordSalt, user.passwordHash);
          } else if (user.password) {
            // Legacy account created before real hashing was added — verify the
            // old way once, then transparently upgrade it to a salted hash.
            try { ok = atob(user.password) === password; } catch(e) { ok = false; }
            if (ok) {
              const salt = genSalt();
              user.passwordHash = await hashPassword(password, salt);
              user.passwordSalt = salt;
              delete user.password;
              LocalDB.setUsers(users);
            }
          }
          if (!ok) throw new Error('Invalid credentials');
          if (user.suspended) { errEl.textContent = 'This account has been suspended. Contact support.'; errEl.classList.add('show'); return; }
          window._currentUser = user;
          App._saveSession(user, remember);
          showToast(`Welcome back, ${(user.fullName||'').split(' ')[0] || 'Darling'}! 🌸`, 'success');
          setTimeout(() => App.launchMain(), 600);
        }
      } catch(err) {
        errEl.textContent = this.parseError(err.code || err.message);
        errEl.classList.add('show');
      }
    });
  },

  // ── FORGOT / RESET PASSWORD ──
  showForgotStep() {
    document.getElementById('si-step-1')?.classList.add('hidden');
    document.getElementById('si-step-forgot')?.classList.remove('hidden');
    document.getElementById('fp-error')?.classList.remove('show');
  },

  cancelForgot() {
    document.getElementById('si-step-forgot')?.classList.add('hidden');
    document.getElementById('si-step-forgot-otp')?.classList.add('hidden');
    document.getElementById('si-step-1')?.classList.remove('hidden');
  },

  async requestPasswordReset() {
    const email = document.getElementById('fp-email')?.value.trim().toLowerCase();
    const errEl = document.getElementById('fp-error');
    errEl.classList.remove('show');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')) {
      errEl.textContent = 'Enter a valid email.'; errEl.classList.add('show'); return;
    }
    if (DB.useFirebase) {
      try {
        await window._FB.sendPasswordResetEmail(window._FB.auth, email);
        showToast('Reset link sent — check your email 🌸', 'success');
        this.cancelForgot();
      } catch(err) {
        errEl.textContent = this.parseError(err.code || err.message);
        errEl.classList.add('show');
      }
      return;
    }
    // Local (no-backend) demo mode: generate a 6-digit OTP client-side.
    const users = LocalDB.getUsers();
    const user = users.find(u => u.email === email);
    if (!user) { errEl.textContent = 'No account found with this email.'; errEl.classList.add('show'); return; }
    const otp = String(Math.floor(100000 + Math.random()*900000));
    this._resetOtp = otp;
    this._resetEmail = email;
    console.log('[Demo] Password reset OTP for', email, '→', otp);
    showToast('OTP generated — check browser console (demo mode)', 'default');
    document.getElementById('si-step-forgot')?.classList.add('hidden');
    document.getElementById('si-step-forgot-otp')?.classList.remove('hidden');
    document.getElementById('fpo-sub').textContent = `Enter the 6-digit code we generated for ${email} (demo mode — shown in console, not real email).`;
  },

  async confirmPasswordReset() {
    const otp = document.getElementById('fp-otp')?.value.trim();
    const newPass = document.getElementById('fp-newpass')?.value;
    const errEl = document.getElementById('fpo-error');
    errEl.classList.remove('show');
    if (otp !== this._resetOtp) { errEl.textContent = 'Incorrect OTP.'; errEl.classList.add('show'); return; }
    if (!newPass || newPass.length < 6) { errEl.textContent = 'Min 6 characters.'; errEl.classList.add('show'); return; }
    const users = LocalDB.getUsers();
    const idx = users.findIndex(u => u.email === this._resetEmail);
    if (idx === -1) { errEl.textContent = 'Account not found.'; errEl.classList.add('show'); return; }
    const salt = genSalt();
    users[idx].passwordHash = await hashPassword(newPass, salt);
    users[idx].passwordSalt = salt;
    delete users[idx].password;
    LocalDB.setUsers(users);
    this._resetOtp = null; this._resetEmail = null;
    showToast('Password reset — please sign in', 'success');
    this.cancelForgot();
  },

  showOTPStep() {
    document.getElementById('si-step-1').classList.add('hidden');
    document.getElementById('si-step-2').classList.remove('hidden');
    // Clear OTP inputs and focus first
    const inputs = document.querySelectorAll('#si-otp-inputs .otp-input');
    inputs.forEach(i => i.value = '');
    if (inputs[0]) inputs[0].focus();
    const err = document.getElementById('si-otp-error');
    if (err) err.classList.remove('show');
    // Re-bind events for these inputs
    this.initOtpInputs();
  },

  cancelAdminOTP() {
    document.getElementById('si-step-2').classList.add('hidden');
    document.getElementById('si-step-1').classList.remove('hidden');
    document.getElementById('si-error')?.classList.remove('show');
  },

  async verifyAdminOTP() {
    const inputs  = document.querySelectorAll('#si-otp-inputs .otp-input');
    const entered = [...inputs].map(i => i.value).join('');
    const errEl   = document.getElementById('si-otp-error');

    if (entered.length < inputs.length) {
      errEl.textContent = 'Please fill in all OTP characters.';
      errEl.classList.add('show');
      return;
    }

    if (entered !== ADMIN_CREDS.otp) {
      errEl.textContent = 'Incorrect OTP. Please try again.';
      errEl.classList.add('show');
      // Shake animation
      const box = document.getElementById('si-step-2');
      box.style.animation = 'shake .4s ease';
      setTimeout(() => box.style.animation = '', 400);
      // Clear inputs
      inputs.forEach(i => i.value = '');
      inputs[0]?.focus();
      return;
    }

    // ✅ Admin OTP correct — launch admin panel
    errEl.classList.remove('show');

    // This local OTP check only proves *who's typing*. Firestore's security
    // rules only allow writes from a Firebase-Authenticated session matching
    // the admin email — so without this step, every admin panel save
    // (categories, images, products…) would silently be rejected by
    // Firestore once deployed live. Signing in here (and auto-creating the
    // matching Firebase account the very first time) makes admin writes
    // actually work on the live site, not just in local testing.
    if (DB.useFirebase && window._FB?.auth) {
      try {
        await window._FB.setPersistence(window._FB.auth, window._FB.browserLocalPersistence);
        await window._FB.signInWithEmailAndPassword(window._FB.auth, ADMIN_CREDS.email, ADMIN_CREDS.password);
      } catch (e) {
        if (e.code === 'auth/user-not-found' || e.code === 'auth/invalid-credential') {
          try {
            await window._FB.createUserWithEmailAndPassword(window._FB.auth, ADMIN_CREDS.email, ADMIN_CREDS.password);
          } catch (e2) {
            console.warn('[Auth] Could not create admin Firebase account — saves may fail:', e2.message);
          }
        } else {
          console.warn('[Auth] Admin Firebase sign-in failed — saves may fail:', e.message);
        }
      }
    }

    const adminUser = {
      id: 'admin_' + Date.now(),
      email: ADMIN_CREDS.email,
      fullName: 'Admin',
      username: 'admin',
      role: 'admin'
    };
    window._currentUser = adminUser;
    App._saveSession(adminUser);
    showToast('Admin access granted 🛡️', 'success');
    setTimeout(() => {
      document.querySelectorAll('.page, .main-website').forEach(p => p.classList.remove('active'));
      document.getElementById('admin-page')?.classList.add('active');
      Admin.verified = true;
      document.getElementById('admin-auth')?.classList.add('hidden');
      document.getElementById('admin-dashboard')?.classList.remove('hidden');
      Admin.renderView('dashboard');
    }, 500);
  },

  parseError(code) {
    const map = {
      'auth/user-not-found':        'No account found with this email.',
      'auth/wrong-password':        'Incorrect password.',
      'auth/invalid-credential':    'Invalid email or password.',
      'auth/email-already-in-use':  'Email already registered.',
      'auth/invalid-email':         'Please enter a valid email.',
      'auth/too-many-requests':     'Too many attempts. Try again later.',
      'Invalid credentials':        'Invalid email or password.',
    };
    return map[code] || 'Invalid email or password.';
  },

  logout() {
    if (DB.useFirebase && window._FB?.auth) {
      window._FB.signOut(window._FB.auth);
    }
    window._currentUser = null;
    App._clearSession();
    Router.go('signin-page');
    // Reset to step 1
    document.getElementById('si-step-1')?.classList.remove('hidden');
    document.getElementById('si-step-2')?.classList.add('hidden');
    showToast('Logged out successfully');
    Cart.updateBadge();
  },
};
// ── HERO SLIDER ───────────────────────────────────
const Hero = {
  slides: [
    { bg:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY6Da638dKytXsvW89vAt4b3aZl7EMOSkBoA3ZhdDsaw&s=1600', eyebrow:'✦ New Season Arrivals', title:'Dress Your\nBest Self', sub:'Curated luxury pieces for the modern woman — crafted to make you unforgettable.', badge:'Shop the Drop' },
    { bg:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrs2THk8hLDhgRJvRyLiZkZi_bqo8VLWDFuHW6ioauYQ&s=1600', eyebrow:'✦ Trend Collection 2025', title:'Style That\nSpeaks Volumes', sub:'Bold silhouettes, rich textures — unapologetically, beautifully you.', badge:'Explore Now' },
    { bg:'https://hbindustries.pk/cdn/shop/files/20-6_fbd08d35-5410-4686-bc0a-0047a9aad63d.jpg?v=1761302628', eyebrow:'✦ Premium Essentials', title:'The Art of\nEffortless Fashion', sub:'Timeless wardrobe pieces elevated for every occasion and mood.', badge:'View Collection' },
    { bg:'https://i0.wp.com/www.theunstitchd.com/women/wp-content/uploads/2025/01/Blouse-and-Korean-Pants.jpg?fit=735%2C1016&ssl=1', eyebrow:'✦ Weekend Glam', title:'Own Every\nRoom You Enter', sub:'From brunch to evening — our edit has you covered head to toe.', badge:'Discover More' },
  ],
  current: 0, timer: null,
  async init() {
    const track = document.getElementById('hero-track');
    if (!track) return;
    // Load admin-managed banners (Admin → Banners); fall back to built-in defaults if none.
    try {
      const banners = await DB.getBanners();
      const active = (banners||[]).filter(b => b.active !== false).sort((a,b)=>(a.order||0)-(b.order||0));
      if (active.length) {
        this.slides = active.map(b => ({ bg:b.bg, eyebrow:b.eyebrow||'', title:b.title||'', sub:b.sub||'', badge:b.badge||'Shop Now', link:b.link||'' }));
      }
    } catch(e) { console.warn('[Hero] Using default slides —', e.message); }
    this.render();
    this.autoPlay();
  },
  render() {
    const track = document.getElementById('hero-track');
    if (!track) return;
    track.innerHTML = this.slides.map((s,i) => `
      <div class="hero-slide ${i===0?'active':''}" data-idx="${i}">
        <div class="hero-slide-bg" style="background-image:url('${s.bg}')"></div>
        <div class="hero-slide-overlay"></div>
        <div class="hero-particle"></div>
        <div class="container" style="height:100%;display:flex;flex-direction:column;justify-content:center">
          <div class="hero-content">
            <div class="hero-badge">${s.badge}</div>
            <p class="hero-eyebrow">${s.eyebrow}</p>
            <h1 class="hero-title">${s.title.replace('\n','<br class=\'\'>').replace(/(\w+)$/, '<span class=\"grad\">$1</span>')}</h1>
            <p class="hero-sub">${s.sub}</p>
            <div class="hero-ctas">
              <a href="${s.link || '#'}" class="btn btn-pink hero-btn-main" ${s.link ? '' : `onclick="CatUI.openCategory(null);return false;"`}>
                <i class="fa-solid fa-bag-shopping"></i>Shop Now
              </a>
              <a href="#" class="btn btn-glass" onclick="App.scrollTo('categories');return false;">
                Explore Collection <i class="fa-solid fa-chevron-right" style="font-size:.65rem"></i>
              </a>
            </div>
            <div class="hero-stats">
              <div class="hero-stat"><span class="hero-stat-num">500+</span><span class="hero-stat-lbl">Styles</span></div>
              <div class="hero-stat-div"></div>
              <div class="hero-stat"><span class="hero-stat-num">10K+</span><span class="hero-stat-lbl">Happy Customers</span></div>
              <div class="hero-stat-div"></div>
              <div class="hero-stat"><span class="hero-stat-num">Weekly</span><span class="hero-stat-lbl">New Drops</span></div>
            </div>
          </div>
        </div>
      </div>`).join('');
    const dots = document.getElementById('hero-dots');
    dots.innerHTML = this.slides.map((_,i) => `<span class="hero-dot ${i===0?'active':''}"></span>`).join('');
    // Scroll hint
    const hint = document.createElement('div');
    hint.className = 'hero-scroll-hint';
    hint.innerHTML = '<span>Scroll</span><i class="fa-solid fa-chevron-down"></i>';
    document.getElementById('hero')?.appendChild(hint);
    // Hide hint on scroll
    window.addEventListener('scroll', () => { if (window.scrollY > 80) hint.style.opacity = '0'; else hint.style.opacity = '.6'; }, { passive: true });
  },
  goTo(idx) {
    document.querySelectorAll('.hero-slide').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.hero-dot').forEach(d => d.classList.remove('active'));
    this.current = (idx + this.slides.length) % this.slides.length;
    document.querySelectorAll('.hero-slide')[this.current]?.classList.add('active');
    document.querySelectorAll('.hero-dot')[this.current]?.classList.add('active');
    clearTimeout(this.timer); this.autoPlay();
  },
  next() { this.goTo(this.current + 1); },
  prev() { this.goTo(this.current - 1); },
  autoPlay() { this.timer = setTimeout(() => this.next(), 5500); },
};

// ── CATEGORIES UI ─────────────────────────────────
const CatUI = {
  render() {
    const el = document.getElementById('category-grid');
    if (!el) return;
    const cats = DB.getCategories().filter(c => !c.parentId).sort((a,b)=>(a.order||0)-(b.order||0));
    if (!cats.length) { el.innerHTML = '<p style="color:var(--charcoal-mid);font-family:var(--font-ui)">No categories yet.</p>'; return; }
    el.innerHTML = cats.map(c => {
      const catId = c.id || c._docId;
      const count = DB.getProducts().filter(p => p.category === catId && !p.hidden).length;
      const img = c.image || `https://picsum.photos/seed/${encodeURIComponent(catId)}/500/500`;
      const safeName = (c.name||'').replace(/'/g,"\\'").replace(/"/g,'&quot;');
      return `
      <div class="category-card" onclick="CatUI.openCategory('${catId}')">
        <div class="category-card-img-wrap" style="background-image:url('${img.replace(/'/g,"%27")}')"></div>
        <div class="category-card-body">
          <h3>${c.name}</h3>
          <div class="category-card-meta">
            <span>${count} Item${count===1?'':'s'}</span>
            <button class="category-arrow-btn" aria-label="Browse ${safeName}" onclick="event.stopPropagation();CatUI.openCategory('${catId}')">
              <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>`;
    }).join('');
  },

  // Opens a dedicated category page listing every product in that category.
  // Pass null / falsy catId to show the full "All Products" shop page.
  openCategory(catId) {
    Products.currentCategory = catId || null;
    Products.renderCategoryPage(catId || null);
    Router.go('category-page');
  },
};

// ── PRODUCTS ──────────────────────────────────────
const Products = {
  currentCategory: null,
  filters: { price: 'all', size: 'all', flag: 'all', brand: 'all', rating: 'all' },
  sort: 'default',

  init() { this.render(); this.renderCarousel(); this.renderNewArrivals(); this.renderSale(); this.renderRecentlyViewed(); this.renderPromoSections(); if (!this._filtersBound) { this.bindFilters(); this._filtersBound = true; } },
  carouselOffset: 0,
  renderCarousel() {
    const el = document.getElementById('products-carousel-track');
    if (!el) return;
    const prods = DB.getProducts().filter(p => !p.hidden);
    el.innerHTML = prods.map(p => this.cardHTML(p)).join('');
    el.style.transform = 'translateX(0)';
    this.carouselOffset = 0;
    this.bindCardEvents(el);
  },
  carouselMove(dir) {
    const track = document.getElementById('products-carousel-track');
    if (!track) return;
    const cardW = (track.children[0]?.offsetWidth || 280) + 16;
    const max = Math.max(0, (track.children.length - Math.floor(track.parentElement.offsetWidth / cardW)) * cardW);
    this.carouselOffset = Math.max(0, Math.min(this.carouselOffset + dir * cardW, max));
    track.style.transform = `translateX(-${this.carouselOffset}px)`;
  },

  getFiltered() {
    let prods = DB.getProducts().filter(p => !p.hidden);
    if (this.currentCategory) prods = prods.filter(p => p.category === this.currentCategory);
    if (this.filters.flag === 'new')        prods = prods.filter(p => p.isNew);
    if (this.filters.flag === 'sale')       prods = prods.filter(p => p.onSale);
    if (this.filters.flag === 'trending')   prods = prods.filter(p => p.trending);
    if (this.filters.flag === 'bestseller') prods = prods.filter(p => p.bestSeller);
    if (this.filters.size !== 'all')  prods = prods.filter(p => (p.sizes||[]).includes(this.filters.size));
    if (this.filters.brand && this.filters.brand !== 'all') prods = prods.filter(p => p.brand === this.filters.brand);
    if (this.filters.rating && this.filters.rating !== 'all') prods = prods.filter(p => (p.rating||0) >= Number(this.filters.rating));
    if (this.filters.price !== 'all') {
      const [mn, mx] = this.filters.price.split('-').map(Number);
      prods = prods.filter(p => {
        const price = p.onSale ? (p.salePrice || p.price) : p.price;
        return mx ? (price >= mn && price <= mx) : price >= mn;
      });
    }
    if (this.sort === 'low-high')     prods.sort((a,b) => (a.onSale?a.salePrice:a.price) - (b.onSale?b.salePrice:b.price));
    if (this.sort === 'high-low')     prods.sort((a,b) => (b.onSale?b.salePrice:b.price) - (a.onSale?a.salePrice:a.price));
    if (this.sort === 'most-viewed')  prods.sort((a,b) => (b.views||0) - (a.views||0));
    if (this.sort === 'best-selling') prods.sort((a,b) => (b.soldCount||0) - (a.soldCount||0));
    if (this.sort === 'rating')       prods.sort((a,b) => (b.rating||0) - (a.rating||0));
    if (this.sort === 'popular')      prods.sort((a,b) => (b.clicks||0) - (a.clicks||0));
    return prods;
  },

  render(containerId = 'products-grid') {
    const el = document.getElementById(containerId);
    if (!el) return;
    const prods = this.getFiltered();
    // Toggle between carousel (all) and grid (filtered)
    const carousel = document.getElementById('products-carousel-track');
    const carouselWrap = document.querySelector('.products-carousel-wrap');
    const hasFilter = this.currentCategory || this.filters.price !== 'all' || this.filters.size !== 'all' || this.filters.flag !== 'all' || this.sort !== 'default';
    if (carouselWrap) carouselWrap.style.display = hasFilter ? 'none' : '';
    el.style.display = hasFilter ? '' : 'none';
    if (!hasFilter) { if (carousel) { carousel.innerHTML = prods.map(p => this.cardHTML(p)).join(''); this.bindCardEvents(carousel); } return; }
    if (!prods.length) {
      el.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="icon">🔍</div><h3>No products found</h3><p>Try adjusting your filters.</p></div>`;
      return;
    }
    el.innerHTML = prods.map(p => this.cardHTML(p)).join('');
    this.bindCardEvents(el);
  },

  renderNewArrivals() {
    const el = document.getElementById('new-arrivals-track');
    if (!el) return;
    const prods = DB.getProducts().filter(p => p.isNew && !p.hidden).slice(0, 8);
    el.innerHTML = prods.map(p => this.cardHTML(p)).join('');
    this.bindCardEvents(el);
  },

  renderSale() {
    const el = document.getElementById('sale-grid');
    if (!el) return;
    const prods = DB.getProducts().filter(p => p.onSale && !p.hidden);
    if (!prods.length) { el.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><div class="icon">🏷️</div><h3>No items on sale right now</h3></div>'; return; }
    el.innerHTML = prods.map(p => this.cardHTML(p)).join('');
    this.bindCardEvents(el);
  },

  // ── Dedicated Category Page ── (opened via CatUI.openCategory)
  // catId === null means "show everything" (All Products / Shop All).
  renderCategoryPage(catId) {
    const titleEl  = document.getElementById('category-page-title');
    const countEl  = document.getElementById('category-page-count');
    const bannerEl = document.getElementById('category-page-banner');
    const gridEl   = document.getElementById('category-page-grid');
    if (!gridEl) return;

    const cats = DB.getCategories();
    const cat  = catId ? cats.find(c => (c.id || c._docId) === catId) : null;
    const prods = DB.getProducts().filter(p => !p.hidden && (!catId || p.category === catId));

    if (titleEl) titleEl.textContent = cat ? cat.name : 'All Products';
    if (countEl) countEl.textContent = `${prods.length} item${prods.length===1?'':'s'}`;
    if (bannerEl) {
      const img = cat?.image || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80';
      bannerEl.style.backgroundImage = `linear-gradient(180deg, rgba(58,44,46,.15), rgba(58,44,46,.55)), url('${img}')`;
    }

    if (!prods.length) {
      gridEl.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="icon">🛍️</div><h3>No products in this category yet</h3><p>Check back soon — new arrivals drop every week.</p></div>`;
      return;
    }
    gridEl.innerHTML = prods.map(p => this.cardHTML(p)).join('');
    this.bindCardEvents(gridEl);
  },

  // ── Recently Viewed (tracked client-side, per device) ──
  trackRecentlyViewed(pid) {
    try {
      let ids = JSON.parse(localStorage.getItem('ds_recently_viewed') || '[]');
      ids = ids.filter(x => x !== pid);
      ids.unshift(pid);
      ids = ids.slice(0, 12);
      localStorage.setItem('ds_recently_viewed', JSON.stringify(ids));
    } catch(e) {}
  },

  renderRecentlyViewed() {
    const wrap = document.getElementById('recently-viewed-section');
    const el = document.getElementById('recently-viewed-track');
    if (!el) return;
    let ids = [];
    try { ids = JSON.parse(localStorage.getItem('ds_recently_viewed') || '[]'); } catch(e) {}
    const all = DB.getProducts();
    const prods = ids.map(id => all.find(p => (p._docId||p.id) === id && !p.hidden)).filter(Boolean);
    if (wrap) wrap.style.display = prods.length ? '' : 'none';
    el.innerHTML = prods.map(p => this.cardHTML(p)).join('');
    this.bindCardEvents(el);
  },

  // ── Promotional Sections (Section: dashboard-controlled via the flags already
  //    set in Admin → Products; no extra admin screen needed — toggling a flag
  //    there automatically surfaces/hides the product in the matching section). ──
  renderPromoSections() {
    const all = DB.getProducts().filter(p => !p.hidden);
    this._renderPromoRail('trending-section',    'trending-track',    all.filter(p => p.trending));
    this._renderPromoRail('bestsellers-section',  'bestsellers-track', all.filter(p => p.bestSeller));
    this._renderPromoRail('featured-section',     'featured-track',    all.filter(p => p.featured));
    this._renderPromoRail('recommended-section',  'recommended-track', this._getRecommended(all));
  },

  _renderPromoRail(sectionId, trackId, prods) {
    const section = document.getElementById(sectionId);
    const track = document.getElementById(trackId);
    if (!track) return;
    if (!prods.length) { if (section) section.style.display = 'none'; return; }
    if (section) section.style.display = '';
    track.innerHTML = prods.slice(0, 10).map(p => this.cardHTML(p)).join('');
    this.bindCardEvents(track);
  },

  // Lightweight "Recommended For You": weight categories from recently-viewed
  // history, fall back to a featured/trending/best-seller mix for new visitors.
  _getRecommended(all) {
    let viewedIds = [];
    try { viewedIds = JSON.parse(localStorage.getItem('ds_recently_viewed') || '[]'); } catch(e) {}
    const viewedCats = viewedIds.map(id => all.find(p => (p._docId||p.id) === id)?.category).filter(Boolean);
    if (viewedCats.length) {
      const catSet = new Set(viewedCats);
      const matches = all.filter(p => catSet.has(p.category) && !viewedIds.includes(p._docId||p.id));
      if (matches.length) return matches;
    }
    return all.filter(p => p.featured || p.trending || p.bestSeller);
  },

  renderRelated(product, containerId = 'related-products-track') {
    const el = document.getElementById(containerId);
    if (!el) return;
    const all = DB.getProducts().filter(p => !p.hidden && (p._docId||p.id) !== (product._docId||product.id));
    const related = all.filter(p => p.category === product.category).slice(0, 8);
    const pool = related.length >= 4 ? related : [...related, ...all.filter(p => !related.includes(p))].slice(0, 8);
    el.innerHTML = pool.map(p => this.cardHTML(p)).join('');
    this.bindCardEvents(el);
  },

  cardHTML(p) {
    const displayPrice = p.onSale && p.salePrice ? p.salePrice : p.price;
    const wishlist = window._wishlistCache || [];
    const isWished = wishlist.includes(p._docId || p.id);
    const cats = DB.getCategories();
    const catName = cats.find(c => (c.id || c._docId) === p.category)?.name || p.category;
    const colorDots = (p.colors||[]).slice(0,4).map(c => `<div class="color-dot" style="background:${colorToHex(c)}" title="${c}" data-color="${c}"></div>`).join('');
    const sizeBtns  = (p.sizes||[]).map(s => `<button class="size-btn" data-size="${s}">${s}</button>`).join('');
    const sku = p.sku || p.id || p._docId;
    const outOfStock = !p.comingSoon && (p.stock||0) <= 0;
    const disabled = outOfStock || p.comingSoon;
    const stars = this.starsHTML(p.rating||0, p.reviewCount||0);
    const badges = [
      p.comingSoon ? '<span class="tag-new" style="background:#8a8a8a">Coming Soon</span>' : '',
      !p.comingSoon && outOfStock ? '<span class="tag-sale" style="background:#555">Out of Stock</span>' : '',
      p.isNew && !p.comingSoon  ? '<span class="tag-new">New</span>'  : '',
      p.onSale && !outOfStock   ? '<span class="tag-sale">Sale</span>': '',
      p.flashSale && !outOfStock ? '<span class="tag-sale" style="background:#d4267a">Flash Sale</span>' : '',
      p.hotDeal && !outOfStock  ? '<span class="tag-sale" style="background:#e8604c">Hot Deal</span>' : '',
      p.trending && !outOfStock ? '<span class="tag-new" style="background:#7a5cd4">Trending</span>' : '',
      p.bestSeller && !outOfStock ? '<span class="tag-new" style="background:#c9942e">Best Seller</span>' : '',
    ].filter(Boolean).join('');
    return `
    <div class="product-card" data-id="${p._docId || p.id}">
      <div class="product-img-wrap" onclick="ProductDetail.open('${p._docId||p.id}')" style="cursor:pointer">
        <img src="${getProductImg(p)}" alt="${p.name}" loading="lazy">
        <div class="product-badges">${badges}</div>
        <button class="product-wishlist ${isWished?'active':''}" data-pid="${p._docId || p.id}" title="Wishlist" onclick="event.stopPropagation()">♥</button>
      </div>
      <div class="product-info">
        <p class="product-id">SKU: ${sku}${p.brand ? ' · ' + p.brand : ''}</p>
        <p class="product-category-tag">${catName}</p>
        <h3 class="product-name" onclick="ProductDetail.open('${p._docId||p.id}')" style="cursor:pointer">${p.name}</h3>
        ${stars}
        <p class="product-desc">${p.desc || ''}</p>
        <div class="color-dot-row">${colorDots}</div>
        <div class="size-select-row">${sizeBtns}</div>
        <div class="product-price-row">
          <div class="product-price">
            ${p.onSale && p.salePrice
              ? `<span class="original">${CONFIG.CURRENCY_SYMBOL}${(p.price||0).toLocaleString()}</span><span class="sale-price">${CONFIG.CURRENCY_SYMBOL}${(p.salePrice||0).toLocaleString()}</span>`
              : `${CONFIG.CURRENCY_SYMBOL}${(p.price||0).toLocaleString()}`}
          </div>
          ${!outOfStock && !p.comingSoon && (p.stock||0) < 5 ? `<span style="font-size:0.72rem;color:#c0392b;font-family:var(--font-ui)">Only ${p.stock} left!</span>` : ''}
        </div>
        <div class="product-variants">
          ${p.waist  ? `<span class="variant-tag">Waist: ${p.waist}</span>`  : ''}
          ${p.length ? `<span class="variant-tag">Length: ${p.length}</span>` : ''}
        </div>
        <div class="product-actions">
          <button class="btn btn-outline btn-sm add-to-cart-btn" data-id="${p._docId || p.id}" ${disabled?'disabled':''}>Add to Cart</button>
          <button class="btn btn-primary btn-sm place-order-btn" data-id="${p._docId || p.id}" ${disabled?'disabled':''}>${p.comingSoon ? 'Coming Soon' : outOfStock ? 'Out of Stock' : 'Place Order'}</button>
        </div>
      </div>
    </div>`;
  },

  starsHTML(rating, count) {
    if (!count) return `<div class="product-rating" style="font-size:.72rem;color:var(--charcoal-mid);margin:.15rem 0"><span style="color:#ddd">★★★★★</span> <span>No reviews yet</span></div>`;
    const full = Math.round(rating);
    const starStr = '★'.repeat(full) + '☆'.repeat(5-full);
    return `<div class="product-rating" style="font-size:.78rem;color:var(--gold-light);margin:.15rem 0">${starStr} <span style="color:var(--charcoal-mid);font-size:.72rem">${rating.toFixed(1)} (${count})</span></div>`;
  },

  bindCardEvents(container) {
    // Observe lazy images
    container.querySelectorAll('img[loading="lazy"]').forEach(img => {
      if (img.complete) img.classList.add('loaded');
      else img.addEventListener('load', () => img.classList.add('loaded'));
    });
    container.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const card = btn.closest('.product-card');
        card.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    container.querySelectorAll('.color-dot').forEach(dot => {
      dot.addEventListener('click', e => {
        e.stopPropagation();
        const card = dot.closest('.product-card');
        card.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
      });
    });
    container.querySelectorAll('.product-wishlist').forEach(btn => {
      btn.addEventListener('click', async e => {
        e.stopPropagation();
        const pid = btn.dataset.pid;
        const w = window._wishlistCache ? [...window._wishlistCache] : await DB.getWishlist();
        const idx = w.indexOf(pid);
        if (idx === -1) { w.push(pid); btn.classList.add('active'); showToast('Added to wishlist ♥', 'success'); }
        else { w.splice(idx,1); btn.classList.remove('active'); showToast('Removed from wishlist'); }
        window._wishlistCache = w;
        await DB.setWishlist(w);
      });
    });
    container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const pid  = btn.dataset.id;
        const card = btn.closest('.product-card');
        const size = card.querySelector('.size-btn.active')?.dataset.size || null;
        const color= card.querySelector('.color-dot.active')?.dataset.color || null;
        Cart.add(pid, size, color);
        DB.trackClick(pid);
      });
    });
    container.querySelectorAll('.place-order-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const pid  = btn.dataset.id;
        const card = btn.closest('.product-card');
        const size = card.querySelector('.size-btn.active')?.dataset.size;
        const color= card.querySelector('.color-dot.active')?.dataset.color;
        const prod = DB.getProducts().find(p => (p._docId || p.id) === pid);
        if (prod) Whatsapp.sendSingleOrder(prod, size, color);
        DB.trackClick(pid);
      });
    });
    container.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('click', () => DB.trackView(card.dataset.id));
    });
  },

  bindFilters() {
    const priceEl  = document.getElementById('filter-price');
    const sizeEl   = document.getElementById('filter-size');
    const sortEl   = document.getElementById('sort-select');
    const brandEl  = document.getElementById('filter-brand');
    const ratingEl = document.getElementById('filter-rating');
    if (brandEl) {
      const brands = [...new Set(DB.getProducts().map(p => p.brand).filter(Boolean))].sort();
      brandEl.innerHTML = '<option value="all">All Brands</option>' + brands.map(b => `<option value="${b}">${b}</option>`).join('');
    }
    if (priceEl)  priceEl.addEventListener('change',  () => { this.filters.price  = priceEl.value;  this.render(); });
    if (sizeEl)   sizeEl.addEventListener('change',   () => { this.filters.size   = sizeEl.value;   this.render(); });
    if (sortEl)   sortEl.addEventListener('change',   () => { this.sort = sortEl.value; this.render(); });
    if (brandEl)  brandEl.addEventListener('change',  () => { this.filters.brand  = brandEl.value;  this.render(); });
    if (ratingEl) ratingEl.addEventListener('change', () => { this.filters.rating = ratingEl.value; this.render(); });
    document.querySelectorAll('.filter-tag[data-flag]').forEach(tag => {
      tag.addEventListener('click', () => {
        document.querySelectorAll('.filter-tag[data-flag]').forEach(t => t.classList.remove('active'));
        tag.classList.add('active');
        this.filters.flag = tag.dataset.flag;
        this.render();
      });
    });
  },
};

// ── PRODUCT DETAIL MODAL (Phase 4/7: related products + reviews) ──
const ProductDetail = {
  current: null,

  async open(pid) {
    const p = DB.getProducts().find(x => (x._docId||x.id) === pid);
    if (!p) return;
    this.current = p;
    Products.trackRecentlyViewed(pid);
    DB.trackView(pid);

    const outOfStock = !p.comingSoon && (p.stock||0) <= 0;
    const disabled = outOfStock || p.comingSoon;
    const cats = DB.getCategories();
    const catName = cats.find(c => (c.id||c._docId) === p.category)?.name || p.category;
    const colorDots = (p.colors||[]).map(c => `<div class="color-dot" style="background:${colorToHex(c)}" title="${c}" data-color="${c}"></div>`).join('');
    const sizeBtns  = (p.sizes||[]).map(s => `<button class="size-btn" data-size="${s}">${s}</button>`).join('');

    document.getElementById('product-detail-overlay')?.remove();
    const overlay = document.createElement('div');
    overlay.className = 'ds-modal-overlay';
    overlay.id = 'product-detail-overlay';
    overlay.innerHTML = `
      <div class="ds-modal ds-modal-wide" style="text-align:left">
        <button class="ds-modal-close" onclick="ProductDetail.close()">&times;</button>
        <div style="display:flex;gap:1.5rem;flex-wrap:wrap">
          <div style="flex:1 1 300px">
            <img id="pd-main-img" src="${getProductImg(p)}" alt="${p.name}" style="width:100%;border-radius:12px;object-fit:cover;aspect-ratio:1/1">
            ${(p.images||[]).length > 1 ? `<div style="display:flex;gap:.5rem;margin-top:.6rem;flex-wrap:wrap">${p.images.map(img => `<img src="${img}" onclick="document.getElementById('pd-main-img').src='${img}'" style="width:56px;height:56px;object-fit:cover;border-radius:8px;cursor:pointer;border:2px solid transparent" onmouseover="this.style.borderColor='var(--pink-mid)'" onmouseout="this.style.borderColor='transparent'">`).join('')}</div>` : ''}
          </div>
          <div style="flex:1 1 320px">
            <p class="product-id">SKU: ${p.sku||''}${p.brand ? ' · ' + p.brand : ''}</p>
            <p class="product-category-tag">${catName}</p>
            <h2 style="font-family:var(--font-display);font-size:1.7rem;margin:.2rem 0">${p.name}</h2>
            <div id="pd-rating">${Products.starsHTML(p.rating||0, p.reviewCount||0)}</div>
            <div class="product-price" style="font-size:1.3rem;margin:.5rem 0">
              ${p.onSale && p.salePrice
                ? `<span class="original">${CONFIG.CURRENCY_SYMBOL}${(p.price||0).toLocaleString()}</span><span class="sale-price">${CONFIG.CURRENCY_SYMBOL}${(p.salePrice||0).toLocaleString()}</span>`
                : `${CONFIG.CURRENCY_SYMBOL}${(p.price||0).toLocaleString()}`}
            </div>
            <p class="sub" style="font-family:var(--font-ui);font-size:.9rem;color:var(--charcoal-mid)">${p.desc||''}</p>
            ${outOfStock ? `<p style="color:#c0392b;font-weight:600">Out of Stock</p>` : p.comingSoon ? `<p style="color:#8a8a8a;font-weight:600">Coming Soon</p>` : (p.stock||0) < 5 ? `<p style="color:#c0392b">Only ${p.stock} left!</p>` : ''}
            ${sizeBtns ? `<div style="margin:.6rem 0"><label style="font-size:.75rem;text-transform:uppercase;color:var(--charcoal-mid)">Size</label><div class="size-select-row">${sizeBtns}</div></div>` : ''}
            ${colorDots ? `<div style="margin:.6rem 0"><label style="font-size:.75rem;text-transform:uppercase;color:var(--charcoal-mid)">Color</label><div class="color-dot-row">${colorDots}</div></div>` : ''}
            <div style="display:flex;align-items:center;gap:.6rem;margin:.8rem 0">
              <label style="font-size:.75rem;text-transform:uppercase;color:var(--charcoal-mid)">Qty</label>
              <input type="number" id="pd-qty" value="1" min="1" max="${Math.max(1,p.stock||1)}" style="width:70px">
            </div>
            <div class="pd-actions-row">
              <button class="btn btn-outline btn-full" id="pd-add-cart" ${disabled?'disabled':''}>Add to Cart</button>
              <button class="btn btn-primary btn-full" id="pd-buy-now" ${disabled?'disabled':''}>${p.comingSoon?'Coming Soon':outOfStock?'Out of Stock':'Buy Now'}</button>
            </div>
          </div>
        </div>

        <div style="margin-top:2rem;border-top:1px solid rgba(0,0,0,.08);padding-top:1.2rem">
          <h3 style="font-family:var(--font-ui);font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:var(--charcoal-mid);margin-bottom:.8rem">Customer Reviews</h3>
          <div id="pd-reviews-list"><div style="text-align:center;padding:1rem"><i class="fa-solid fa-spinner fa-spin" style="color:var(--pink-mid)"></i></div></div>
          ${window._currentUser ? `
          <div style="margin-top:1rem">
            <label style="font-size:.75rem;text-transform:uppercase;color:var(--charcoal-mid)">Your Rating</label>
            <div id="pd-star-input" style="font-size:1.4rem;color:#ddd;cursor:pointer;margin:.3rem 0">${'★'.repeat(5).split('').map((s,i)=>`<span data-val="${i+1}">★</span>`).join('')}</div>
            <textarea class="order-msg-box" id="pd-review-text" placeholder="Share your thoughts on this product..."></textarea>
            <button class="btn btn-pink" onclick="ProductDetail.submitReview()">Submit Review</button>
          </div>` : `<p class="sub" style="font-size:.85rem"><a href="#" onclick="ProductDetail.close();Router.go('signin-page')">Sign in</a> to write a review.</p>`}
        </div>
      </div>`;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('show'));

    this._bindDetailEvents();
    this.loadReviews(pid);
  },

  _bindDetailEvents() {
    const overlay = document.getElementById('product-detail-overlay');
    overlay.querySelectorAll('.size-btn').forEach(b => b.addEventListener('click', () => { overlay.querySelectorAll('.size-btn').forEach(x=>x.classList.remove('active')); b.classList.add('active'); }));
    overlay.querySelectorAll('.color-dot').forEach(b => b.addEventListener('click', () => { overlay.querySelectorAll('.color-dot').forEach(x=>x.classList.remove('active')); b.classList.add('active'); }));
    let starVal = 0;
    overlay.querySelectorAll('#pd-star-input span').forEach(s => {
      s.addEventListener('click', () => {
        starVal = Number(s.dataset.val);
        overlay.querySelectorAll('#pd-star-input span').forEach(x => x.style.color = Number(x.dataset.val) <= starVal ? 'var(--gold-light)' : '#ddd');
        this._pendingRating = starVal;
      });
    });
    overlay.querySelector('#pd-add-cart')?.addEventListener('click', () => {
      const size = overlay.querySelector('.size-btn.active')?.dataset.size || null;
      const color = overlay.querySelector('.color-dot.active')?.dataset.color || null;
      const qty = Math.max(1, Number(overlay.querySelector('#pd-qty').value) || 1);
      for (let i=0;i<qty;i++) Cart.add(this.current._docId||this.current.id, size, color);
      DB.trackClick(this.current._docId||this.current.id);
    });
    overlay.querySelector('#pd-buy-now')?.addEventListener('click', () => {
      const size = overlay.querySelector('.size-btn.active')?.dataset.size;
      const color = overlay.querySelector('.color-dot.active')?.dataset.color;
      this.close();
      Whatsapp.sendSingleOrder(this.current, size, color);
    });
  },

  async loadReviews(pid) {
    const el = document.getElementById('pd-reviews-list');
    if (!el) return;
    const reviews = (await DB.getReviews(pid)).filter(r => r.status === 'approved');
    if (!reviews.length) { el.innerHTML = '<p class="sub" style="font-size:.85rem">No reviews yet — be the first to share your thoughts!</p>'; return; }
    el.innerHTML = reviews.map(r => `
      <div style="padding:.7rem 0;border-bottom:1px solid rgba(0,0,0,.06)">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <strong style="font-size:.85rem">${escapeHtml(r.userName||'Customer')}</strong>
          <span style="color:var(--gold-light);font-size:.85rem">${'★'.repeat(r.rating||0)}${'☆'.repeat(5-(r.rating||0))}</span>
        </div>
        <p style="font-size:.85rem;color:var(--charcoal-mid);margin-top:.2rem">${escapeHtml(r.text||'')}</p>
      </div>`).join('');
  },

  async submitReview() {
    if (!window._currentUser) { showToast('Please sign in to write a review 🌸', 'error'); return; }
    const rating = this._pendingRating || 0;
    const text = document.getElementById('pd-review-text')?.value.trim() || '';
    if (!rating) { showToast('Please select a star rating', 'error'); return; }
    const pid = this.current._docId || this.current.id;
    await DB.addReview({
      pid, userId: window._currentUser.id,
      userName: window._currentUser.fullName || window._currentUser.username || 'Customer',
      rating, text,
    });
    showToast('Thanks for your review! 🌸', 'success');
    this._pendingRating = 0;
    document.getElementById('pd-review-text').value = '';
    document.querySelectorAll('#pd-star-input span').forEach(x => x.style.color = '#ddd');
    this.loadReviews(pid);
    // Refresh rating shown in modal header + underlying product list
    const updated = DB.getProducts().find(p => (p._docId||p.id) === pid);
    if (updated) document.getElementById('pd-rating').innerHTML = Products.starsHTML(updated.rating||0, updated.reviewCount||0);
    Products.render(); Products.renderCarousel(); Products.renderPromoSections();
  },

  close() { document.getElementById('product-detail-overlay')?.remove(); },
};

// ── CART ──────────────────────────────────────────
const Cart = {

  // ── Select / deselect / bulk delete (cart page checkboxes) ──────
  selectAll()   { document.querySelectorAll('.cart-item-chk').forEach(c => c.checked = true); },
  deselectAll() { document.querySelectorAll('.cart-item-chk').forEach(c => c.checked = false); },
  async deleteSelected() {
    const cart = await DB.getCart();
    const toKeep = [];
    document.querySelectorAll('#cart-items-list .cart-item').forEach(row => {
      const chk = row.querySelector('.cart-item-chk');
      if (chk && !chk.checked) {
        const { pid, size, color } = row.dataset;
        const item = cart.find(i => i.pid===pid && i.size===size && i.color===color);
        if (item) toKeep.push(item);
      }
    });
    if (toKeep.length === cart.length) { showToast('No items selected', 'error'); return; }
    window._cartCache = toKeep;
    await DB.setCart(toKeep);
    this.renderPage(); this.updateBadge();
    showToast('Selected items removed');
  },

  // ── Add item (async — saves to Firestore or localStorage) ──────
  async add(pid, size, color) {
    const cart = await DB.getCart();
    const prod = DB.getProducts().find(p => (p._docId || p.id) === pid);
    if (!prod) return;
    const existing = cart.find(i => i.pid === pid && i.size === size && i.color === color);
    if (existing) existing.qty++;
    else cart.push({ pid, size: size||(prod.sizes||[])[0]||'', color: color||(prod.colors||[])[0]||'',
                     qty: 1, price: prod.onSale && prod.salePrice ? prod.salePrice : prod.price,
                     name: prod.name, imgUrl: prod.imgUrl || '', addedAt: new Date().toISOString() });
    window._cartCache = cart;
    await DB.setCart(cart);
    this.updateBadge();
    showToast(`${prod.name} added to bag 🛍️`, 'success');
  },

  // ── Remove item ─────────────────────────────────────────────────
  async remove(pid, size, color) {
    const cart = (await DB.getCart()).filter(i => !(i.pid===pid && i.size===size && i.color===color));
    window._cartCache = cart;
    await DB.setCart(cart);
    this.renderPage(); this.updateBadge();
  },

  // ── Update quantity ─────────────────────────────────────────────
  async updateQty(pid, size, color, delta) {
    const cart = await DB.getCart();
    const item = cart.find(i => i.pid===pid && i.size===size && i.color===color);
    if (item) {
      item.qty = Math.max(1, item.qty + delta);
      window._cartCache = cart;
      await DB.setCart(cart);
      this.renderPage(); this.updateBadge();
    }
  },

  // ── Clear cart ──────────────────────────────────────────────────
  async clear() {
    window._cartCache = [];
    await DB.setCart([]);
    this.updateBadge();
  },

  // ── Badge (reads from in-memory cache — instant, no async) ──────
  updateBadge() {
    const items = window._cartCache || [];
    const total = items.reduce((s,i) => s + (i.qty||1), 0);
    document.querySelectorAll('.cart-badge').forEach(b => {
      b.textContent = total || '';
      b.style.display = total ? 'flex' : 'none';
    });
  },

  // ── Sync cache from DB on boot/login ───────────────────────────
  async syncCache() {
    window._cartCache = await DB.getCart();
    this.updateBadge();
  },

  // ── Total ───────────────────────────────────────────────────────
  getTotal(items) {
    return items.reduce((s,i) => {
      const prod = DB.getProducts().find(p => (p._docId||p.id) === i.pid);
      const price = prod?.onSale && prod?.salePrice ? prod.salePrice : (prod?.price || i.price || 0);
      return s + price * (i.qty||1);
    }, 0);
  },

  // ── Render full cart page ───────────────────────────────────────
  async renderPage() {
    const el = document.getElementById('cart-items-list');
    if (!el) return;
    const cart = await DB.getCart();
    window._cartCache = cart;
    if (!cart.length) {
      el.innerHTML = `<div class="empty-state"><div class="icon">🛍️</div><h3>Your cart is empty</h3><p>Add some beautiful pieces to get started.</p><br><a href="#" class="btn btn-pink" onclick="App.showHome()">Shop Now</a></div>`;
      const summaryBox = document.getElementById('cart-summary-box');
      if (summaryBox) summaryBox.innerHTML = '';
      return;
    }
    el.innerHTML = cart.map((item, idx) => {
      const prod = DB.getProducts().find(p => (p._docId||p.id) === item.pid);
      if (!prod) return '';
      const price = prod.onSale && prod.salePrice ? prod.salePrice : prod.price;
      const img   = getProductImg(prod);
      return `
      <div class="cart-item" data-idx="${idx}" data-pid="${item.pid}" data-size="${item.size}" data-color="${item.color}">
        <input type="checkbox" class="cart-checkbox cart-item-chk" checked>
        <img class="cart-item-img" src="${img}" alt="${prod.name}" loading="lazy">
        <div>
          <div class="cart-item-name">${prod.name}</div>
          <div class="cart-item-meta">Size: ${item.size} · Color: ${item.color} · ${CONFIG.CURRENCY_SYMBOL}${price.toLocaleString()} each</div>
          <div class="qty-control">
            <button class="qty-btn" onclick="Cart.updateQty('${item.pid}','${item.size}','${item.color}',-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="Cart.updateQty('${item.pid}','${item.size}','${item.color}',1)">+</button>
          </div>
        </div>
        <div class="cart-item-right">
          <div class="cart-item-total">${CONFIG.CURRENCY_SYMBOL}${(price * item.qty).toLocaleString()}</div>
          <button class="cart-remove-btn" onclick="Cart.remove('${item.pid}','${item.size}','${item.color}')"><i class="fa-regular fa-trash-can"></i></button>
        </div>
      </div>`;
    }).join('');
    // Summary
    const total = this.getTotal(cart);
    const summaryBox = document.getElementById('cart-summary-box');
    if (summaryBox) summaryBox.innerHTML = `
      <div class="cart-summary">
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal (${cart.reduce((s,i)=>s+(i.qty||1),0)} items)</span><span>${CONFIG.CURRENCY_SYMBOL}${total.toLocaleString()}</span></div>
        <div class="summary-total"><span>Total</span><span>${CONFIG.CURRENCY_SYMBOL}${total.toLocaleString()}</span></div>
        <button class="btn btn-pink btn-full" onclick="App.showCheckout()">Proceed to Checkout</button>
        <button class="btn btn-outline btn-full" onclick="Cart.clear().then(()=>Cart.renderPage())" style="margin-top:.5rem">Clear Cart</button>
      </div>`;
  },

  // ── Init ────────────────────────────────────────────────────────
  init() {
    this.syncCache().then(() => this.renderPage());
  },
};

// ── WISHLIST CACHE SYNC (mirrors Cart's pattern) ─────────────────
async function syncWishlistCache() {
  window._wishlistCache = await DB.getWishlist();
}

// ── NEW ARRIVALS CAROUSEL ─────────────────────────
const Carousel = {
  offset: 0,
  move(dir) {
    const track = document.getElementById('new-arrivals-track');
    if (!track || !track.children.length) return;
    const cardW = (track.children[0]?.offsetWidth || 250) + 16;
    const max = Math.max(0, (track.children.length - Math.floor(track.parentElement.offsetWidth / cardW)) * cardW);
    this.offset = Math.max(0, Math.min(this.offset + dir * cardW, max));
    track.style.transform = `translateX(-${this.offset}px)`;
  },
};

// ── SEARCH ─────────────────────────────────────────
const Search = {
  query(q) {
    q = (q || '').trim().toLowerCase();
    const dropdowns = [document.getElementById('search-dropdown')].filter(Boolean);
    if (!q) { dropdowns.forEach(d => { d.classList.remove('show'); d.innerHTML = ''; }); return; }
    const results = DB.getProducts().filter(p =>
      (p.name||'').toLowerCase().includes(q) ||
      (p.sku||'').toLowerCase().includes(q) ||
      (p.category||'').toLowerCase().includes(q)
    ).slice(0, 6);
    const html = results.length
      ? results.map(p => `
        <div class="search-result-item" onclick="Search.goToProduct('${p._docId||p.id}')">
          <img src="${getProductImg(p)}" alt="${p.name}">
          <div class="search-result-info"><div class="name">${p.name}</div><div class="cat">SKU: ${p.sku||''}</div></div>
        </div>`).join('')
      : `<div class="search-no-results">No products found for "${q}"</div>`;
    dropdowns.forEach(d => { d.innerHTML = html; d.classList.add('show'); });
  },
  goToProduct(pid) {
    document.getElementById('search-dropdown')?.classList.remove('show');
    const nav = document.getElementById('nav-search'); if (nav) nav.value = '';
    const mob = document.getElementById('mobile-search'); if (mob) mob.value = '';
    App.showHome();
    setTimeout(() => { ProductDetail.open(pid); }, 250);
  },
};

// ── WHATSAPP ORDERING ─────────────────────────────
const Whatsapp = {
  buildOrderText(items, customer, orderId) {
    const lines = ['🌸 *New Order — The Darling Studio* 🌸'];
    if (orderId) lines.push(`Order ID: #${orderId.slice(-6).toUpperCase()}`);
    lines.push('');
    items.forEach(i => lines.push(
      `• ${i.name}${i.sku ? ` (SKU: ${i.sku})` : ''} — Size: ${i.size||'-'}, Color: ${i.color||'-'} × ${i.qty} = ${CONFIG.CURRENCY_SYMBOL}${(i.price*i.qty).toLocaleString()}`
    ));
    const total = items.reduce((s,i) => s + i.price*i.qty, 0);
    lines.push('', `*Total: ${CONFIG.CURRENCY_SYMBOL}${total.toLocaleString()}*`);
    if (customer) {
      lines.push('', `Name: ${customer.name}`, `Phone: ${customer.phone}`, `Address: ${customer.address}`);
      if (customer.note) lines.push(`Note: ${customer.note}`);
    }
    return lines.join('\n');
  },
  send(text) {
    window.open(`https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  },
  sendSingleOrder(prod, size, color) {
    const price = prod.onSale && prod.salePrice ? prod.salePrice : prod.price;
    App._openCheckoutModal([{
      pid: prod._docId || prod.id, sku: prod.sku, name: prod.name, price, qty: 1,
      size: size || (prod.sizes||[])[0] || '', color: color || (prod.colors||[])[0] || ''
    }]);
  },
};

// ── CHECKOUT ───────────────────────────────────────
// ── PAYMENTS (backend-backed card checkout) ──────────
// Talks to the Node backend in /server. Card payment stays hidden in the
// UI unless the backend reports it's actually configured AND its charge
// currency matches this store's display currency (see server/src/routes
// /payments.js — this prevents ever silently charging the wrong amount
// in the wrong currency).
// ── IMAGE UPLOADER (Cloudinary via backend) ───────────
// Drag-and-drop widget that fills an existing URL <input>/<textarea>
// with the uploaded image's Cloudinary URL. Deliberately doesn't change
// how products/categories/banners are saved — those still just read the
// same text field they always did — so this can be safely mounted next
// to every existing "paste an image URL" field without touching the
// save logic at all. If the backend isn't running or Cloudinary isn't
// configured yet, the field is simply left as a manual URL input.
const ImageUploader = {
  async _authHeader() {
    const user = window._FB?.auth?.currentUser;
    if (!user) return {};
    try { return { Authorization: `Bearer ${await user.getIdToken()}` }; }
    catch (e) { return {}; }
  },

  /**
   * @param {HTMLElement} containerEl - empty element to render the drop zone into
   * @param {{folder:string, multiple?:boolean, onUploaded:(result:object)=>void}} opts
   */
  mount(containerEl, { folder = 'misc', multiple = false, onUploaded } = {}) {
    if (!containerEl) return;
    containerEl.innerHTML = `
      <div class="ds-upload-zone" tabindex="0" role="button" aria-label="Upload image">
        <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" ${multiple ? 'multiple' : ''} style="display:none">
        <div class="ds-upload-zone-label"><i class="fa-solid fa-cloud-arrow-up"></i> Drag & drop image${multiple ? 's' : ''} here, or click to browse</div>
        <div class="ds-upload-progress" style="display:none;height:4px;background:rgba(255,255,255,.15);border-radius:2px;margin-top:.5rem;overflow:hidden"><div class="ds-upload-progress-bar" style="height:100%;width:0%;background:var(--pink-mid);transition:width .2s"></div></div>
        <div class="ds-upload-err" style="display:none;color:#e57373;font-size:.75rem;margin-top:.4rem"></div>
      </div>`;
    const zone = containerEl.querySelector('.ds-upload-zone');
    const input = containerEl.querySelector('input[type=file]');
    const ctx = {
      folder, onUploaded,
      label: containerEl.querySelector('.ds-upload-zone-label'),
      progressWrap: containerEl.querySelector('.ds-upload-progress'),
      progressBar: containerEl.querySelector('.ds-upload-progress-bar'),
      errEl: containerEl.querySelector('.ds-upload-err'),
    };
    const openPicker = () => input.click();
    zone.addEventListener('click', openPicker);
    zone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPicker(); } });
    zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('drag-over'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
    zone.addEventListener('drop', (e) => {
      e.preventDefault(); zone.classList.remove('drag-over');
      if (e.dataTransfer.files?.length) this._handleFiles(e.dataTransfer.files, multiple, ctx);
    });
    input.addEventListener('change', () => {
      if (input.files?.length) this._handleFiles(input.files, multiple, ctx);
      input.value = '';
    });
  },

  async _handleFiles(fileList, multiple, ctx) {
    const files = multiple ? Array.from(fileList) : [fileList[0]];
    for (const file of files) {
      // eslint-disable-next-line no-await-in-loop
      await this._uploadOne(file, ctx);
    }
  },

  async _uploadOne(file, { folder, onUploaded, label, progressWrap, progressBar, errEl }) {
    errEl.style.display = 'none';
    if (file.size > 8 * 1024 * 1024) {
      errEl.textContent = 'Image too large — max 8MB.';
      errEl.style.display = 'block';
      return;
    }
    const headers = await this._authHeader();
    progressWrap.style.display = 'block';
    progressBar.style.width = '0%';
    label.textContent = `Uploading ${file.name}…`;

    try {
      const result = await new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', `${CONFIG.API_BASE_URL}/uploads/image`);
        if (headers.Authorization) xhr.setRequestHeader('Authorization', headers.Authorization);
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) progressBar.style.width = `${Math.round((e.loaded / e.total) * 100)}%`;
        };
        xhr.onload = () => {
          let body = {};
          try { body = JSON.parse(xhr.responseText); } catch (e) { /* non-JSON error body */ }
          if (xhr.status >= 200 && xhr.status < 300) resolve(body);
          else reject(new Error(body?.error?.message || `Upload failed (${xhr.status})`));
        };
        xhr.onerror = () => reject(new Error('Upload failed — check your connection'));
        const fd = new FormData();
        fd.append('image', file);
        fd.append('folder', folder);
        xhr.send(fd);
      });
      progressBar.style.width = '100%';
      label.innerHTML = `<i class="fa-solid fa-check" style="color:#2e7d32"></i> Uploaded — drag & drop another, or click to browse`;
      onUploaded?.(result);
    } catch (e) {
      errEl.textContent = e.message || 'Upload failed';
      errEl.style.display = 'block';
      label.innerHTML = `<i class="fa-solid fa-cloud-arrow-up"></i> Drag & drop image here, or click to browse`;
    } finally {
      setTimeout(() => { progressWrap.style.display = 'none'; }, 800);
    }
  },
};

// ── EMAIL (backend-triggered transactional email) ─────
// Thin client for the backend's queue-based email system (Phase 4). Every
// call here is fire-and-forget from the caller's perspective — email
// delivery happens async on the backend, so nothing in the UI should
// ever await these in a way that blocks the user. If the backend isn't
// running or email isn't configured, these calls fail silently (caught
// by whoever calls them with .catch(()=>{})) — checkout, signup, etc.
// all work identically whether or not email is set up.
const Email = {
  async _authHeader() {
    const user = window._FB?.auth?.currentUser;
    if (!user) return {};
    try { return { Authorization: `Bearer ${await user.getIdToken()}` }; }
    catch (e) { return {}; }
  },

  async _post(path, body) {
    const headers = { 'Content-Type': 'application/json', ...(await this._authHeader()) };
    const res = await fetch(`${CONFIG.API_BASE_URL}${path}`, { method: 'POST', headers, body: JSON.stringify(body || {}) });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.error?.message || `Request failed (${res.status})`);
    }
    return res.json().catch(() => ({}));
  },

  sendWelcome(name) { return this._post('/email/welcome', { name }); },
  notifyOrderPlaced(orderId) { return this._post('/email/order-placed', { orderId }); },
  notifyOrderStatus(orderId, status) { return this._post('/email/order-status', { orderId, status }); },
  notifyLowStock(productId, name, stock, sku) { return this._post('/email/low-stock', { productId, name, stock, sku }); },
  sendNewsletter(payload) { return this._post('/email/newsletter', payload); },
};

// ── ORDERS (backend order lifecycle — stock, invoices, returns) ──
// Wraps the backend endpoints that do what a client-only Firestore write
// can't safely do: an atomic stock check across every line item (so two
// people can't both "win" the last unit), a persisted timeline, PDF
// invoices, and return requests. The order document itself is still
// created by DB.addOrder exactly as before — call Orders.place() right
// after that succeeds.
const Orders = {
  async _authHeader() {
    const user = window._FB?.auth?.currentUser;
    if (!user) return {};
    try { return { Authorization: `Bearer ${await user.getIdToken()}` }; }
    catch (e) { return {}; }
  },

  async _call(method, path, body) {
    const headers = { ...(await this._authHeader()) };
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const res = await fetch(`${CONFIG.API_BASE_URL}${path}`, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      const e = new Error(err?.error?.message || `Request failed (${res.status})`);
      e.status = res.status;
      e.details = err?.error?.details;
      throw e;
    }
    return res.status === 204 ? null : res.json().catch(() => ({}));
  },

  place(orderId) { return this._call('POST', `/orders/${orderId}/place`); },
  cancel(orderId) { return this._call('POST', `/orders/${orderId}/cancel`); },
  getTimeline(orderId) { return this._call('GET', `/orders/${orderId}/timeline`); },
  requestReturn(orderId, reason) { return this._call('POST', `/orders/${orderId}/return-request`, { reason }); },

  /** Downloads the invoice PDF — needs an auth header, so a plain <a href> won't work; fetches as a blob instead. */
  async downloadInvoice(orderId) {
    try {
      const headers = await this._authHeader();
      const res = await fetch(`${CONFIG.API_BASE_URL}/orders/${orderId}/invoice`, { headers });
      if (!res.ok) throw new Error('Could not generate invoice');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `invoice-${orderId.slice(-6).toUpperCase()}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    } catch (e) {
      showToast(e.message || 'Could not download invoice', 'error');
    }
  },
};

const Payments = {
  _config: null,

  async loadConfig() {
    if (this._config) return this._config;
    try {
      const res = await fetch(`${CONFIG.API_BASE_URL}/payments/config`);
      if (!res.ok) throw new Error('bad response');
      this._config = await res.json();
    } catch (e) {
      this._config = { gateways: [], currency: null, stripePublishableKey: null };
    }
    return this._config;
  },

  async isCardAvailable() {
    const cfg = await this.loadConfig();
    const stripeReady = (cfg.gateways || []).some((g) => g.name === 'stripe' && g.configured);
    const currencyMatches = (cfg.currency || '').toUpperCase() === CONFIG.CURRENCY.toUpperCase();
    return Boolean(stripeReady && cfg.stripePublishableKey && currencyMatches);
  },

  async _authHeader() {
    const user = window._FB?.auth?.currentUser;
    if (!user) return {};
    try {
      const token = await user.getIdToken();
      return { Authorization: `Bearer ${token}` };
    } catch (e) {
      return {};
    }
  },

  async createIntent(orderId) {
    const headers = { 'Content-Type': 'application/json', ...(await this._authHeader()) };
    const res = await fetch(`${CONFIG.API_BASE_URL}/payments/intent`, {
      method: 'POST', headers, body: JSON.stringify({ orderId }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body?.error?.message || 'Could not start payment');
    return body;
  },

  async retry(orderId) {
    const headers = { 'Content-Type': 'application/json', ...(await this._authHeader()) };
    const res = await fetch(`${CONFIG.API_BASE_URL}/payments/${orderId}/retry`, { method: 'POST', headers });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body?.error?.message || 'Could not retry payment');
    return body;
  },

  async _loadStripeJs(publishableKey) {
    if (!window.Stripe) {
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://js.stripe.com/v3/';
        s.onload = resolve;
        s.onerror = () => reject(new Error('Could not load Stripe.js'));
        document.head.appendChild(s);
      });
    }
    return window.Stripe(publishableKey);
  },

  /** Opens a card-entry modal for an already-created order, and calls onSuccess() once payment confirms. */
  async openCardModal(orderId, onSuccess) {
    const cfg = await this.loadConfig();
    let intent;
    try {
      intent = await this.createIntent(orderId);
    } catch (e) {
      showToast(e.message || 'Could not start payment', 'error');
      return;
    }

    let stripe;
    try {
      stripe = await this._loadStripeJs(cfg.stripePublishableKey);
    } catch (e) {
      showToast('Could not load payment form. Please try again.', 'error');
      return;
    }

    document.getElementById('payment-modal-overlay')?.remove();
    const overlay = document.createElement('div');
    overlay.className = 'ds-modal-overlay';
    overlay.id = 'payment-modal-overlay';
    overlay.innerHTML = `
      <div class="ds-modal">
        <button class="ds-modal-close" onclick="Payments._cancel()">&times;</button>
        <h2 style="font-family:var(--font-display);font-size:1.4rem;margin-bottom:1rem">Pay by Card</h2>
        <div id="payment-element" style="margin-bottom:1rem"></div>
        <div id="payment-form-err" class="auth-error"></div>
        <button class="btn btn-pink btn-full" id="card-pay-btn">Pay Now</button>
      </div>`;
    document.body.appendChild(overlay);

    const elements = stripe.elements({ clientSecret: intent.clientSecret });
    const paymentElement = elements.create('payment');
    paymentElement.mount('#payment-element');
    this._pendingOrderId = orderId;

    document.getElementById('card-pay-btn').onclick = async () => {
      const btn = document.getElementById('card-pay-btn');
      btn.disabled = true;
      btn.textContent = 'Processing…';
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: { return_url: window.location.href },
        redirect: 'if_required',
      });
      if (error) {
        document.getElementById('payment-form-err').textContent = error.message;
        document.getElementById('payment-form-err').classList.add('show');
        btn.disabled = false;
        btn.textContent = 'Pay Now';
        return;
      }
      overlay.remove();
      onSuccess();
    };
  },

  _cancel() {
    document.getElementById('payment-modal-overlay')?.remove();
    showToast('Payment cancelled — your order is saved and can be paid from your Profile > Orders.', 'default');
  },
};

const Checkout = {
  validate({ name, phone, email, province, city, address }) {
    const errors = {};
    if (!name || name.length < 2 || name.length > 60) errors.name = 'Enter your full name (2–60 characters).';
    else if (!/^[a-zA-Z\u00C0-\u024F\u0600-\u06FF' .-]+$/.test(name)) errors.name = 'Name contains invalid characters.';

    const phoneDigits = (phone||'').replace(/[\s-]/g, '');
    if (!/^(\+92|0)?3\d{9}$/.test(phoneDigits)) errors.phone = 'Enter a valid Pakistani mobile number (e.g. 03001234567).';

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';

    if (!province) errors.province = 'Select your province.';

    if (!city || city.length < 2 || city.length > 50) errors.city = 'Enter a valid city (2–50 characters).';
    else if (!/^[a-zA-Z\u00C0-\u024F\u0600-\u06FF' .-]+$/.test(city)) errors.city = 'City contains invalid characters.';

    if (!address || address.length < 5 || address.length > 200) errors.address = 'Enter a complete address (5–200 characters).';

    return errors;
  },

  showFieldErrors(errors) {
    ['name','phone','email','province','city','address'].forEach(f => {
      const el = document.getElementById(`co-${f}-err`);
      const input = document.getElementById(`co-${f}`);
      if (el) { el.textContent = errors[f] || ''; el.classList.toggle('show', !!errors[f]); }
      if (input) input.classList.toggle('error', !!errors[f]);
    });
  },

  async submit() {
    const name     = document.getElementById('co-name')?.value.trim() || '';
    const phone    = document.getElementById('co-phone')?.value.trim() || '';
    const email    = document.getElementById('co-email')?.value.trim() || '';
    const province = document.getElementById('co-province')?.value.trim() || '';
    const city     = document.getElementById('co-city')?.value.trim() || '';
    const address  = document.getElementById('co-address')?.value.trim() || '';
    const note     = document.getElementById('co-note')?.value.trim() || '';

    const errors = this.validate({ name, phone, email, province, city, address });
    this.showFieldErrors(errors);
    const formErrEl = document.getElementById('co-form-err');
    if (Object.keys(errors).length) {
      if (formErrEl) { formErrEl.textContent = 'Please fix the highlighted fields above.'; formErrEl.classList.add('show'); }
      document.getElementById(`co-${Object.keys(errors)[0]}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (formErrEl) formErrEl.classList.remove('show');

    const items = App._checkoutItems || [];
    const total = App._checkoutTotal ?? App._checkoutSubtotal ?? 0;
    const coupon = App._appliedCoupon || null;
    if (!items.length) { showToast('No items to order', 'error'); return; }

    const fullAddress = [address, city, province].filter(Boolean).join(', ');

    const paymentMethod = document.querySelector('input[name="co-payment"]:checked')?.value || 'cod';

    const order = {
      userId: window._currentUser?.id || null,
      customerName: name, phone, email, province, city, address, note,
      fullAddress,
      items: items.map(i => ({ pid:i.pid, sku:i.sku||'', name:i.name, size:i.size, color:i.color, qty:i.qty, price:i.price })),
      subtotal: App._checkoutSubtotal || total,
      couponCode: coupon?.code || null,
      total, status: 'pending',
      paymentMethod,
      paymentStatus: paymentMethod === 'card' ? 'unpaid' : null,
    };

    let orderId;
    try { orderId = await DB.addOrder(order); }
    catch (e) { showToast('Could not save order. Please try again.', 'error'); return; }
    if (coupon) { try { await DB.applyCouponUsage(coupon.code); } catch(e) {} }

    // Reserves stock atomically (so two customers can't both "win" the
    // last unit), records the first timeline entry, and queues the
    // order-placed email — all in one backend call. A genuine 409 means
    // something in the cart sold out between browsing and checkout, which
    // is worth stopping for; any other failure (backend not deployed yet,
    // momentarily unreachable) is swallowed so COD/WhatsApp checkout keeps
    // working exactly as it did before this existed.
    try {
      await Orders.place(orderId);
    } catch (e) {
      if (e.status === 409) {
        const short = e.details?.insufficient || [];
        const names = short.map(i => i.name).filter(Boolean).join(', ');
        showToast(names ? `Sorry, "${names}" just sold out. Please update your cart.` : 'Sorry, an item in your order just sold out.', 'error');
        return;
      }
      // any other error: non-blocking, order stays recorded as before
    }

    // Remove purchased items from the cart
    try {
      const cart = await DB.getCart();
      const keys = items.map(i => `${i.pid}|${i.size}|${i.color}`);
      const remaining = cart.filter(i => !keys.includes(`${i.pid}|${i.size}|${i.color}`));
      window._cartCache = remaining;
      await DB.setCart(remaining);
      Cart.updateBadge();
      if (document.getElementById('cart-items-list')) Cart.renderPage();
    } catch (e) { /* non-fatal */ }

    if (paymentMethod === 'card') {
      // Order is already saved (paymentStatus: 'unpaid') — if the customer
      // closes the card modal or the payment fails, nothing is lost; they
      // can retry from Profile > Orders, same as a normal failed-payment
      // recovery flow.
      App.closeCheckout();
      Payments.openCardModal(orderId, () => App._showOrderConfirmation(order, orderId));
      return;
    }

    // COD and "Order via WhatsApp" both notify the store the same way this
    // always worked before card payment existed — WhatsApp is how the
    // store owner sees every non-card order, not just ones explicitly
    // marked "whatsapp".
    Whatsapp.send(Whatsapp.buildOrderText(items, { name, phone, address: fullAddress, note }, orderId));
    App._showOrderConfirmation(order, orderId);
  },
};

// ── PROFILE PAGE ───────────────────────────────────
const Profile = {
  activeTab: 'orders',

  init() {
    const u = window._currentUser;
    if (!u) { Router.go('signin-page'); return; }
    const avatar = document.getElementById('profile-avatar');
    const nameEl = document.getElementById('profile-name');
    const emailEl = document.getElementById('profile-email');
    if (avatar) avatar.textContent = (u.fullName || u.username || 'U').charAt(0).toUpperCase();
    if (nameEl) nameEl.textContent = u.fullName || u.username || 'Darling';
    if (emailEl) emailEl.textContent = u.email || '';
    this.showTab(this.activeTab);
  },

  showTab(tab) {
    this.activeTab = tab;
    document.querySelectorAll('.profile-nav-item[data-tab]').forEach(n => n.classList.toggle('active', n.dataset.tab === tab));
    const el = document.getElementById('profile-content');
    if (!el) return;
    if (tab === 'orders') this.renderOrdersTab(el);
    else if (tab === 'wishlist') this.renderWishlistTab(el);
    else if (tab === 'edit') this.renderEditTab(el);
  },

  async renderOrdersTab(el) {
    el.innerHTML = `<div id="profile-orders-panel" class="active-panel">
      <h3 style="font-family:var(--font-ui);font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;color:var(--charcoal-mid);margin-bottom:1rem">Order History</h3>
      <div style="text-align:center;padding:2rem"><i class="fa-solid fa-spinner fa-spin" style="color:var(--pink-mid)"></i></div>
    </div>`;
    const orders = await DB.getOrders(window._currentUser.id);
    window._orderSnapshot = orders;
    this.renderOrders(orders);
  },

  renderOrders(orders) {
    const panel = document.getElementById('profile-orders-panel');
    if (!panel) return;
    if (!orders.length) {
      panel.innerHTML = `<div class="empty-state"><div class="icon">📦</div><h3>No orders yet</h3><p>Your placed orders will show up here.</p></div>`;
      return;
    }
    panel.innerHTML = orders.map(o => `
      <div class="order-history-item">
        <h4>Order #${(o.id||'').slice(-6).toUpperCase()} <span style="font-family:var(--font-ui);font-size:.7rem;color:${ORDER_STATUS_META[o.status]?.color||'var(--pink-dark)'};text-transform:capitalize">— ${ORDER_STATUS_META[o.status]?.label || o.status || 'Pending'}</span></h4>
        <p>${(o.items||[]).map(i => `${i.name} ×${i.qty}`).join(', ')}</p>
        <p>Total: ${CONFIG.CURRENCY_SYMBOL}${(o.total||0).toLocaleString()} · ${formatOrderDate(o.createdAt)}</p>
        ${this.paymentStatusHTML(o)}
        ${this.orderTrackerHTML(o.status)}
        ${this.orderActionsHTML(o)}
        ${this.cancelOrderHTML(o)}
      </div>`).join('');
  },

  orderActionsHTML(o) {
    const parts = [`<button class="btn btn-outline" style="padding:.3rem .8rem;font-size:.75rem" onclick="Orders.downloadInvoice('${o.id}')">📄 Invoice</button>`];
    if (o.status === 'delivered' && !o._returnRequested) {
      parts.push(`<button class="btn btn-outline" style="padding:.3rem .8rem;font-size:.75rem" onclick="Profile.requestReturn('${o.id}')">↩ Request Return</button>`);
    }
    return `<div style="margin-top:.6rem;display:flex;gap:.6rem;flex-wrap:wrap">${parts.join('')}</div>`;
  },

  async requestReturn(orderId) {
    const reason = prompt('Briefly tell us why you\'d like to return this order:');
    if (!reason || reason.trim().length < 3) return;
    try {
      await Orders.requestReturn(orderId, reason.trim());
      showToast('Return request submitted — we\'ll be in touch shortly', 'success');
    } catch (e) {
      showToast(e.message || 'Could not submit return request', 'error');
    }
  },

  paymentStatusHTML(o) {
    if (o.paymentMethod !== 'card') return '';
    const labels = {
      unpaid: ['Payment not completed', 'var(--charcoal-mid)'],
      created: ['Payment pending', '#b8860b'],
      processing: ['Payment processing', '#b8860b'],
      succeeded: ['Paid', '#2e7d32'],
      failed: ['Payment failed', '#c0392b'],
      refunded: ['Refunded', 'var(--charcoal-mid)'],
      partially_refunded: ['Partially refunded', 'var(--charcoal-mid)'],
    };
    const [label, color] = labels[o.paymentStatus] || ['Payment status unknown', 'var(--charcoal-mid)'];
    const canRetry = ['unpaid', 'failed'].includes(o.paymentStatus);
    return `<div style="margin-top:.4rem;display:flex;align-items:center;gap:.6rem;flex-wrap:wrap">
      <span style="font-family:var(--font-ui);font-size:.75rem;color:${color}">💳 ${label}</span>
      ${canRetry ? `<button class="btn btn-outline" style="padding:.3rem .8rem;font-size:.75rem" onclick="Profile.retryPayment('${o.id}')">Retry Payment</button>` : ''}
    </div>`;
  },

  async retryPayment(orderId) {
    Payments.openCardModal(orderId, async () => {
      showToast('Payment successful! 🎉', 'success');
      const orders = await DB.getOrders(window._currentUser.id);
      window._orderSnapshot = orders;
      this.renderOrders(orders);
    });
  },

  // Customers can self-cancel a fresh order — same as most real shopping
  // apps — but only within a short window before it starts being fulfilled,
  // so it doesn't clash with a courier already on the way.
  _CANCEL_WINDOW_HOURS: 4,
  _orderCreatedDate(ts) {
    if (!ts) return null;
    const d = ts.seconds ? new Date(ts.seconds * 1000) : new Date(ts);
    return isNaN(d.getTime()) ? null : d;
  },

  cancelOrderHTML(o) {
    if (['cancelled','shipped','delivered'].includes(o.status)) return '';
    const created = this._orderCreatedDate(o.createdAt);
    if (!created) return '';
    const hoursLeft = this._CANCEL_WINDOW_HOURS - (Date.now() - created.getTime()) / 3600000;
    if (hoursLeft <= 0) return '';
    const mins = Math.round(hoursLeft * 60);
    const label = mins >= 60 ? `${Math.floor(mins/60)}h ${mins%60}m` : `${mins}m`;
    return `<div style="margin-top:.7rem;display:flex;align-items:center;gap:.7rem;flex-wrap:wrap">
      <button class="btn btn-outline" style="padding:.4rem 1rem;font-size:.78rem" onclick="Profile.cancelOrder('${o.id}')">Cancel Order</button>
      <span style="font-family:var(--font-ui);font-size:.72rem;color:var(--charcoal-mid)">Cancellable for ${label} more</span>
    </div>`;
  },

  async cancelOrder(orderId) {
    if (!confirm('Cancel this order? This cannot be undone.')) return;
    try {
      try {
        // Backend cancel: writes the status, restocks reserved inventory,
        // records a timeline entry, and emails the customer — all in one call.
        await Orders.cancel(orderId);
      } catch (e) {
        // Backend not deployed/reachable yet — fall back to the plain
        // Firestore write so cancellation still works either way.
        await DB.updateOrderStatus(orderId, 'cancelled');
      }
      showToast('Order cancelled', 'success');
      const orders = await DB.getOrders(window._currentUser.id);
      window._orderSnapshot = orders;
      this.renderOrders(orders);
    } catch (e) {
      showToast('Could not cancel order. Please try again.', 'error');
    }
  },

  // ── Visual order-tracking stepper (Pending → Confirmed → Processing → Packed → Shipped → Delivered) ──
  orderTrackerHTML(status) {
    if (status === 'cancelled') {
      return `<div style="margin-top:.7rem;font-size:.8rem;color:${ORDER_STATUS_META.cancelled.color};display:flex;align-items:center;gap:.4rem">
        <i class="fa-solid ${ORDER_STATUS_META.cancelled.icon}"></i> This order was cancelled.
      </div>`;
    }
    const steps = ['pending','confirmed','processing','packed','shipped','delivered'];
    const curIdx = Math.max(0, steps.indexOf(status || 'pending'));
    return `<div class="order-tracker">
      ${steps.map((s, i) => `
        <div class="order-tracker-step ${i <= curIdx ? 'done' : ''} ${i === curIdx ? 'current' : ''}">
          <div class="order-tracker-dot"><i class="fa-solid ${ORDER_STATUS_META[s].icon}"></i></div>
          <span>${ORDER_STATUS_META[s].label}</span>
        </div>`).join('')}
    </div>`;
  },

  async renderWishlistTab(el) {
    el.innerHTML = `<h3 style="font-family:var(--font-ui);font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;color:var(--charcoal-mid);margin-bottom:1rem">Wishlist</h3>
      <div class="products-grid" id="profile-wishlist-grid" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">
        <div style="grid-column:1/-1;text-align:center;padding:2rem"><i class="fa-solid fa-spinner fa-spin" style="color:var(--pink-mid)"></i></div>
      </div>`;
    const wishlist = await DB.getWishlist();
    window._wishlistCache = wishlist;
    const grid = document.getElementById('profile-wishlist-grid');
    if (!grid) return;
    const products = DB.getProducts().filter(p => wishlist.includes(p._docId || p.id));
    if (!products.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="icon">♥</div><h3>Your wishlist is empty</h3><p>Tap the heart on any product to save it here.</p></div>`;
      return;
    }
    grid.innerHTML = products.map(p => Products.cardHTML(p)).join('');
    Products.bindCardEvents(grid);
  },

  renderEditTab(el) {
    const u = window._currentUser;
    el.innerHTML = `
      <h3 style="font-family:var(--font-ui);font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;color:var(--charcoal-mid);margin-bottom:1rem">Edit Profile</h3>
      <div class="form-row">
        <div class="form-group"><label>Full Name</label><input id="ep-fullname" value="${u.fullName||''}"></div>
        <div class="form-group"><label>Phone</label><input id="ep-phone" value="${u.phone||''}"></div>
      </div>
      <div class="form-group"><label>Delivery Address</label><input id="ep-address" value="${u.address||''}"></div>
      <button class="btn btn-pink" onclick="Profile.saveEdit()">Save Changes</button>
    `;
  },

  async saveEdit() {
    const data = {
      fullName: document.getElementById('ep-fullname').value.trim(),
      phone: document.getElementById('ep-phone').value.trim(),
      address: document.getElementById('ep-address').value.trim(),
    };
    await DB.updateUser(window._currentUser.id, data);
    const nameEl = document.getElementById('profile-name');
    if (nameEl) nameEl.textContent = data.fullName || window._currentUser.username;
    App._saveSession(window._currentUser);
    showToast('Profile updated ✓', 'success');
  },
};

// ── FOOTER INFO PAGES (About/Contact/FAQ/Policies) + Newsletter ──
const InfoPages = {
  content: {
    about: {
      title: 'About Us',
      body: `<p>The Darling Studio is a Faisalabad-based fashion label creating hand-picked, studio-styled pieces for the modern trendsetter. Every drop is curated in small batches — considered, not mass-produced.</p>
             <p>We believe getting dressed should feel like an act of self-expression, not a chore. That's the whole idea behind every collection we put out.</p>`
    },
    contact: {
      title: 'Contact Us',
      body: `<p>We'd love to hear from you.</p>
             <p><i class="fa-solid fa-envelope"></i> &nbsp;hello@thedarlingstudio.pk</p>
             <p><i class="fa-brands fa-whatsapp"></i> &nbsp;+92 300 0000000</p>
             <p><i class="fa-solid fa-location-dot"></i> &nbsp;Faisalabad, Punjab, Pakistan</p>
             <p style="margin-top:.8rem;font-size:.85rem;color:var(--charcoal-mid)">Studio hours: Monday–Saturday, 11am–8pm.</p>
             <hr style="margin:1rem 0;border:none;border-top:1px solid rgba(0,0,0,.08)">
             <p style="font-weight:600;margin-bottom:.5rem">Or send us a message directly</p>
             <div class="admin-form-group"><input id="contact-name" placeholder="Your name"></div>
             <div class="admin-form-group"><input id="contact-email" type="email" placeholder="Your email"></div>
             <div class="admin-form-group"><input id="contact-subject" placeholder="Subject"></div>
             <div class="admin-form-group"><textarea id="contact-message" rows="3" placeholder="How can we help?"></textarea></div>
             <div id="contact-form-err" class="auth-error"></div>
             <button class="btn btn-pink btn-full" onclick="InfoPages.submitContactForm()">Send Message</button>`
    },
    faq: {
      title: 'Frequently Asked Questions',
      body: `<p><b>How long does delivery take?</b><br>Typically 3–5 working days within Pakistan.</p>
             <p><b>Can I pay on delivery?</b><br>Yes, Cash on Delivery is available nationwide.</p>
             <p><b>Do you accept exchanges?</b><br>Yes — see our Return Policy below for details.</p>
             <p><b>Do I need an account to order?</b><br>No — you can check out as a guest, or create an account to save your addresses and track order history.</p>`
    },
    returns: {
      title: 'Return Policy',
      body: `<p>Items may be returned within 4 days of delivery, provided they're unused, unwashed, and in their original packaging with tags attached.</p>
             <p>To start a return, contact us with your order number via WhatsApp or email and we'll walk you through the next steps.</p>
             <p>Sale items and made-to-order pieces are final sale unless defective.</p>`
    },
    refund: {
      title: 'Refund Policy',
      body: `<p>Once a returned item is received and inspected, refunds are processed to your original payment method within 5–7 working days.</p>
             <p>Cash-on-Delivery orders are refunded via bank transfer or store credit, whichever you prefer.</p>
             <p>Shipping charges are non-refundable except where the return is due to our error (wrong or defective item).</p>`
    },
    privacy: {
      title: 'Privacy Policy',
      body: `<p>We collect only what's needed to process your order and improve your shopping experience: name, contact details, delivery address, and order history.</p>
             <p>We never sell your personal data to third parties. Information is used solely for order fulfilment, customer support, and — if you opt in — occasional newsletter updates.</p>
             <p>You can request access to or deletion of your data at any time by contacting us.</p>`
    },
    terms: {
      title: 'Terms & Conditions',
      body: `<p>By placing an order with The Darling Studio, you agree to provide accurate delivery and contact information and to pay the listed price (including any applicable delivery fee) at checkout or on delivery.</p>
             <p>Product colours may vary slightly from photos due to screen display differences. Stock is limited and subject to availability at the time of order confirmation.</p>
             <p>We reserve the right to cancel orders in cases of suspected fraud or pricing errors.</p>`
    },
  },

  show(key) {
    const c = this.content[key];
    if (!c) return;
    document.getElementById('info-modal-overlay')?.remove();
    const overlay = document.createElement('div');
    overlay.className = 'ds-modal-overlay';
    overlay.id = 'info-modal-overlay';
    overlay.innerHTML = `
      <div class="ds-modal" style="max-width:520px;text-align:left">
        <button class="ds-modal-close" onclick="InfoPages.close()">&times;</button>
        <h2 style="font-family:var(--font-display);font-size:1.5rem;margin-bottom:.9rem">${c.title}</h2>
        <div style="font-size:.9rem;line-height:1.7;color:var(--charcoal)">${c.body}</div>
      </div>`;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('show'));
    overlay.addEventListener('click', e => { if (e.target === overlay) this.close(); });
  },
  close() {
    const overlay = document.getElementById('info-modal-overlay');
    if (!overlay) return;
    overlay.classList.remove('show');
    setTimeout(() => overlay.remove(), 250);
  },

  async subscribeNewsletter(e) {
    e.preventDefault();
    const input = document.getElementById('newsletter-email');
    const email = (input?.value || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Enter a valid email address', 'error'); return; }
    await DB.addNewsletterSignup(email);
    showToast('Subscribed! Welcome to the studio 🌸', 'success');
    if (input) input.value = '';
  },

  async submitContactForm() {
    const name = document.getElementById('contact-name')?.value.trim() || '';
    const email = document.getElementById('contact-email')?.value.trim() || '';
    const subject = document.getElementById('contact-subject')?.value.trim() || '';
    const message = document.getElementById('contact-message')?.value.trim() || '';
    const errEl = document.getElementById('contact-form-err');
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || !message) {
      if (errEl) { errEl.textContent = 'Please fill in your name, a valid email, subject, and message.'; errEl.classList.add('show'); }
      return;
    }
    if (errEl) errEl.classList.remove('show');
    try {
      const headers = { 'Content-Type': 'application/json' };
      const res = await fetch(`${CONFIG.API_BASE_URL}/support/contact`, { method: 'POST', headers, body: JSON.stringify({ name, email, subject, message }) });
      if (!res.ok) throw new Error((await res.json().catch(() => ({})))?.error?.message || 'Could not send message');
      showToast('Message sent — we\'ll get back to you soon 🌸', 'success');
      this.close();
    } catch (e) {
      if (errEl) { errEl.textContent = e.message || 'Could not send your message right now. Please try WhatsApp or email instead.'; errEl.classList.add('show'); }
    }
  },
};

// ── ADMIN PANEL ────────────────────────────────────
const Admin = {
  verified: false,
  currentView: 'dashboard',
  editingId: null,

  async login() {
    const email = document.getElementById('admin-email-input').value.trim().toLowerCase();
    const pass  = document.getElementById('admin-pass-input').value;
    const errEl = document.getElementById('admin-login-err');
    if (email === ADMIN_CREDS.email.toLowerCase() && pass === ADMIN_CREDS.password) {
      // Sign in to Firebase Auth too (or create the account the first time) —
      // Firestore's admin-only rules require this, or every save here would
      // silently fail once the site is live on Firebase.
      if (DB.useFirebase && window._FB?.auth) {
        try {
          await window._FB.setPersistence(window._FB.auth, window._FB.browserLocalPersistence);
          await window._FB.signInWithEmailAndPassword(window._FB.auth, ADMIN_CREDS.email, ADMIN_CREDS.password);
        } catch (e) {
          if (e.code === 'auth/user-not-found' || e.code === 'auth/invalid-credential') {
            try { await window._FB.createUserWithEmailAndPassword(window._FB.auth, ADMIN_CREDS.email, ADMIN_CREDS.password); }
            catch (e2) { console.warn('[Auth] Could not create admin Firebase account — saves may fail:', e2.message); }
          } else {
            console.warn('[Auth] Admin Firebase sign-in failed — saves may fail:', e.message);
          }
        }
      }
      const adminUser = { id: 'admin_'+Date.now(), email: ADMIN_CREDS.email, fullName: 'Admin', username: 'admin', role: 'admin' };
      window._currentUser = adminUser;
      App._saveSession(adminUser);
      this.verified = true;
      document.getElementById('admin-auth')?.classList.add('hidden');
      document.getElementById('admin-dashboard')?.classList.remove('hidden');
      this.renderView('dashboard');
      showToast('Welcome, Admin 🛡️', 'success');
    } else if (errEl) {
      errEl.textContent = 'Invalid admin email or password.';
      errEl.style.display = 'block';
    }
  },

  renderView(view) {
    this.currentView = view;
    document.querySelectorAll('.admin-nav-item[data-view]').forEach(n => n.classList.toggle('active', n.dataset.view === view));
    const el = document.getElementById('admin-main-content');
    if (!el) return;
    const renderers = {
      dashboard: this.renderDashboard, analytics: this.renderAnalytics, products: this.renderProducts,
      'add-product': this.renderAddProduct, categories: this.renderCategories,
      orders: this.renderOrders, customers: this.renderCustomers, reviews: this.renderReviews,
      banners: this.renderBanners, coupons: this.renderCoupons, brands: this.renderBrands,
      newsletter: this.renderNewsletter,
      returns: this.renderReturns, support: this.renderSupport,
    };
    (renderers[view] || this.renderDashboard).call(this, el);
  },

  async renderDashboard(el) {
    el.innerHTML = `<h2>Dashboard Overview</h2>
      <div class="stat-cards" id="dash-stats"><div class="empty-state"><i class="fa-solid fa-spinner fa-spin" style="color:var(--pink-soft)"></i></div></div>
      <div style="display:flex;gap:1.5rem;flex-wrap:wrap;margin-top:1.5rem">
        <div style="flex:1 1 280px">
          <h3>Order Status Breakdown</h3>
          <div id="dash-status-breakdown"><div class="empty-state"><i class="fa-solid fa-spinner fa-spin" style="color:var(--pink-soft)"></i></div></div>
        </div>
        <div style="flex:1 1 280px">
          <h3>⚠️ Low Stock Alerts</h3>
          <div id="dash-lowstock"><div class="empty-state"><i class="fa-solid fa-spinner fa-spin" style="color:var(--pink-soft)"></i></div></div>
        </div>
      </div>
      <h3 style="margin-top:1.5rem">Recent Orders</h3>
      <div id="dash-recent-orders"><div class="empty-state"><i class="fa-solid fa-spinner fa-spin" style="color:var(--pink-soft)"></i></div></div>`;
    const [orders, users] = await Promise.all([DB.getOrders(), DB.getUsers()]);
    const products = DB.getProducts(), categories = DB.getCategories();
    const revenue = orders.reduce((s,o) => s + (o.total||0), 0);
    const pending = orders.filter(o => o.status === 'pending').length;
    const completed = orders.filter(o => o.status === 'delivered').length;
    const cancelled = orders.filter(o => o.status === 'cancelled').length;
    const lowStockCount = products.filter(p => !p.comingSoon && !p.hidden && (p.stock||0) > 0 && (p.stock||0) < 5).length;
    const statsEl = document.getElementById('dash-stats');
    if (statsEl) statsEl.innerHTML = `
      <div class="stat-card"><div class="num">${CONFIG.CURRENCY_SYMBOL}${revenue.toLocaleString()}</div><div class="lbl">Total Revenue</div></div>
      <div class="stat-card"><div class="num">${orders.length}</div><div class="lbl">Total Orders</div></div>
      <div class="stat-card"><div class="num">${users.length}</div><div class="lbl">Customers</div></div>
      <div class="stat-card"><div class="num">${products.length}</div><div class="lbl">Products</div></div>
      <div class="stat-card"><div class="num">${pending}</div><div class="lbl">Pending Orders</div></div>
      <div class="stat-card"><div class="num">${completed}</div><div class="lbl">Completed Orders</div></div>
      <div class="stat-card"><div class="num">${cancelled}</div><div class="lbl">Cancelled Orders</div></div>
      <div class="stat-card"><div class="num">${lowStockCount}</div><div class="lbl">Low Stock Alerts</div></div>`;

    // Order status breakdown
    const breakdownEl = document.getElementById('dash-status-breakdown');
    if (breakdownEl) {
      const statuses = ORDER_STATUSES;
      const counts = statuses.map(s => orders.filter(o => o.status === s).length);
      const max = Math.max(1, ...counts);
      const colors = Object.fromEntries(statuses.map(s => [s, ORDER_STATUS_META[s].color]));
      breakdownEl.innerHTML = `<div style="display:flex;flex-direction:column;gap:.5rem">
        ${statuses.map((s,i) => `<div style="display:flex;align-items:center;gap:.6rem">
          <span style="width:80px;font-size:.8rem;text-transform:capitalize;color:var(--charcoal-mid)">${s}</span>
          <div style="flex:1;background:rgba(255,255,255,.08);border-radius:6px;overflow:hidden;height:14px">
            <div style="width:${(counts[i]/max*100)}%;background:${colors[s]};height:100%"></div>
          </div>
          <span style="width:24px;text-align:right;font-size:.8rem">${counts[i]}</span>
        </div>`).join('')}
      </div>`;
    }

    // Low stock alerts (stock < 5, not coming soon, not hidden)
    const lowStockEl = document.getElementById('dash-lowstock');
    if (lowStockEl) {
      const lowStock = products.filter(p => !p.comingSoon && !p.hidden && (p.stock||0) > 0 && (p.stock||0) < 5)
        .sort((a,b) => (a.stock||0) - (b.stock||0)).slice(0, 8);
      const outStock = products.filter(p => !p.comingSoon && !p.hidden && (p.stock||0) <= 0).length;
      lowStockEl.innerHTML = lowStock.length || outStock
        ? `<div style="display:flex;flex-direction:column;gap:.4rem">
            ${lowStock.map(p => `<div style="display:flex;justify-content:space-between;font-size:.85rem;padding:.35rem .6rem;background:rgba(255,193,7,.08);border-radius:6px">
              <span>${p.name}</span><span style="color:#e0a800;font-weight:600">${p.stock} left</span></div>`).join('')}
            ${outStock ? `<div style="font-size:.8rem;color:#c0392b;margin-top:.3rem">${outStock} product(s) are completely out of stock — see Products tab.</div>` : ''}
          </div>`
        : `<p style="font-size:.85rem;color:var(--charcoal-mid)">All products are well stocked ✓</p>`;
    }

    const recentEl = document.getElementById('dash-recent-orders');
    if (recentEl) {
      const recent = orders.slice(0, 6);
      recentEl.innerHTML = recent.length
        ? `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead><tbody>
          ${recent.map(o => `<tr><td>#${(o.id||'').slice(-6).toUpperCase()}</td><td>${escapeHtml(o.customerName||'-')}</td><td>${CONFIG.CURRENCY_SYMBOL}${(o.total||0).toLocaleString()}</td><td style="text-transform:capitalize">${o.status||'pending'}</td><td>${formatOrderDate(o.createdAt)}</td></tr>`).join('')}
          </tbody></table></div>`
        : `<div class="empty-state"><div class="icon">📦</div><h3>No orders yet</h3></div>`;
    }
  },

  renderAnalytics(el) {
    const products = [...DB.getProducts()].sort((a,b) => (b.views||0) - (a.views||0)).slice(0, 10);
    const maxViews = Math.max(1, ...products.map(p => p.views||0));
    el.innerHTML = `<h2>Analytics</h2>
      <h3>Top Viewed Products</h3>
      <div class="chart-bar-wrap">${products.map(p => `<div class="chart-bar" style="height:${Math.max(6,(p.views||0)/maxViews*100)}%" title="${p.name}: ${p.views||0} views"></div>`).join('')}</div>
      <div class="admin-table-wrap" style="margin-top:1.3rem"><table class="admin-table"><thead><tr><th>Product</th><th>Views</th><th>Clicks</th><th>CTR</th></tr></thead><tbody>
      ${products.map(p => `<tr><td>${p.name}</td><td>${p.views||0}</td><td>${p.clicks||0}</td><td>${p.views ? ((p.clicks||0)/p.views*100).toFixed(1) : '0.0'}%</td></tr>`).join('')}
      </tbody></table></div>`;
  },

  renderProducts(el) {
    const products = DB.getProducts();
    el.innerHTML = `<h2>Products (${products.length})</h2>
      <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Img</th><th>SKU</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Flags</th><th>Actions</th></tr></thead><tbody>
      ${products.map(p => `<tr>
        <td><img src="${getProductImg(p)}" alt=""></td>
        <td>${p.sku||''}</td>
        <td>${p.name}</td>
        <td>${p.category}</td>
        <td>${CONFIG.CURRENCY_SYMBOL}${(p.price||0).toLocaleString()}${p.onSale ? ` <span style="color:var(--gold-light)">(${CONFIG.CURRENCY_SYMBOL}${(p.salePrice||0).toLocaleString()})</span>` : ''}</td>
        <td>${p.stock||0}</td>
        <td>${[p.isNew&&'New',p.onSale&&'Sale',p.trending&&'Trending',p.bestSeller&&'Best Seller',p.hotDeal&&'Hot Deal',p.flashSale&&'Flash Sale',p.comingSoon&&'Coming Soon',p.featured&&'Featured',p.hidden&&'Hidden'].filter(Boolean).join(', ') || '—'}</td>
        <td class="admin-actions">
          <button class="admin-btn admin-btn-edit" onclick="Admin.editProduct('${p._docId||p.id}')">Edit</button>
          <button class="admin-btn admin-btn-sale" onclick="Admin.toggleSale('${p._docId||p.id}')">${p.onSale?'Unsale':'Sale'}</button>
          <button class="admin-btn admin-btn-del" onclick="Admin.deleteProduct('${p._docId||p.id}')">Delete</button>
        </td>
      </tr>`).join('')}
      </tbody></table></div>`;
  },

  editProduct(id) { this.editingId = id; this.renderView('add-product'); },
  cancelEdit() { this.editingId = null; this.renderView('products'); },

  async renderAddProduct(el) {
    const editing = this.editingId ? DB.getProducts().find(p => (p._docId||p.id) === this.editingId) : null;
    const cats = DB.getCategories();
    const brands = await DB.getBrands();
    const extraImgs = (editing?.images || []).filter(u => u && u !== editing?.imgUrl);
    el.innerHTML = `
      <h2>${editing ? 'Edit Product' : 'Add New Product'}</h2>
      <div class="admin-form-grid">
        <div class="admin-form-group"><label>Product Name</label><input id="ap-name" value="${editing?.name||''}"></div>
        <div class="admin-form-group"><label>Category</label><select id="ap-category">${cats.map(c => `<option value="${c.id||c._docId}" ${editing?.category===(c.id||c._docId)?'selected':''}>${c.parentId ? '— ' : ''}${c.name}</option>`).join('')}</select></div>
        <div class="admin-form-group"><label>Brand</label>
          <select id="ap-brand">
            <option value="">— Select Brand —</option>
            ${brands.map(b => `<option value="${b.name}" ${editing?.brand===b.name?'selected':''}>${b.name}</option>`).join('')}
          </select>
        </div>
        <div class="admin-form-group"><label>Price (${CONFIG.CURRENCY_SYMBOL})</label><input type="number" id="ap-price" value="${editing?.price||''}"></div>
        <div class="admin-form-group"><label>Sale Price</label><input type="number" id="ap-saleprice" value="${editing?.salePrice||''}"></div>
        <div class="admin-form-group"><label>Stock</label><input type="number" id="ap-stock" value="${editing?.stock??0}"></div>
        <div class="admin-form-group"><label>Main Image URL</label><input id="ap-img" value="${editing?.imgUrl||''}"></div>
        <div class="admin-form-group admin-span-full"><div id="ap-img-uploader"></div></div>
        <div class="admin-form-group admin-span-full"><label>Additional Image URLs (one per line, up to 4 more)</label><textarea id="ap-imgs" rows="3" placeholder="https://...\nhttps://...">${extraImgs.join('\n')}</textarea></div>
        <div class="admin-form-group admin-span-full"><div id="ap-imgs-uploader"></div></div>
        <div class="admin-form-group"><label>Sizes (comma separated)</label><input id="ap-sizes" value="${(editing?.sizes||[]).join(', ')}"></div>
        <div class="admin-form-group"><label>Colors (comma separated)</label><input id="ap-colors" value="${(editing?.colors||[]).join(', ')}"></div>
        <div class="admin-form-group"><label>Waist</label><input id="ap-waist" value="${editing?.waist||''}"></div>
        <div class="admin-form-group"><label>Length</label><input id="ap-length" value="${editing?.length||''}"></div>
        <div class="admin-form-group admin-span-full"><label>Description</label><textarea id="ap-desc" rows="3">${editing?.desc||''}</textarea></div>
        <div class="admin-form-group admin-span-full">
          <label style="margin-bottom:.4rem;display:block">Status Labels & Flags</label>
          <div style="display:flex;flex-wrap:wrap;gap:.8rem">
            <label style="display:flex;align-items:center;gap:.4rem;text-transform:none"><input type="checkbox" id="ap-isnew" ${editing?.isNew?'checked':''} style="width:auto"> New Arrival</label>
            <label style="display:flex;align-items:center;gap:.4rem;text-transform:none"><input type="checkbox" id="ap-onsale" ${editing?.onSale?'checked':''} style="width:auto"> On Sale</label>
            <label style="display:flex;align-items:center;gap:.4rem;text-transform:none"><input type="checkbox" id="ap-trending" ${editing?.trending?'checked':''} style="width:auto"> Trending</label>
            <label style="display:flex;align-items:center;gap:.4rem;text-transform:none"><input type="checkbox" id="ap-bestseller" ${editing?.bestSeller?'checked':''} style="width:auto"> Best Seller</label>
            <label style="display:flex;align-items:center;gap:.4rem;text-transform:none"><input type="checkbox" id="ap-hotdeal" ${editing?.hotDeal?'checked':''} style="width:auto"> Hot Deal</label>
            <label style="display:flex;align-items:center;gap:.4rem;text-transform:none"><input type="checkbox" id="ap-flashsale" ${editing?.flashSale?'checked':''} style="width:auto"> Flash Sale</label>
            <label style="display:flex;align-items:center;gap:.4rem;text-transform:none"><input type="checkbox" id="ap-comingsoon" ${editing?.comingSoon?'checked':''} style="width:auto"> Coming Soon</label>
            <label style="display:flex;align-items:center;gap:.4rem;text-transform:none"><input type="checkbox" id="ap-featured" ${editing?.featured?'checked':''} style="width:auto"> Featured</label>
            <label style="display:flex;align-items:center;gap:.4rem;text-transform:none"><input type="checkbox" id="ap-hidden" ${editing?.hidden?'checked':''} style="width:auto"> Hidden (not shown on storefront)</label>
          </div>
        </div>
      </div>
      <div style="display:flex;gap:.6rem;margin-top:1.2rem">
        <button class="btn btn-pink" onclick="Admin.saveProduct()">${editing ? 'Save Changes' : 'Add Product'}</button>
        ${editing ? '<button class="btn btn-outline" style="color:#fff;border-color:rgba(255,255,255,.2)" onclick="Admin.cancelEdit()">Cancel</button>' : ''}
      </div>`;
    ImageUploader.mount(document.getElementById('ap-img-uploader'), {
      folder: 'products',
      onUploaded: (r) => { document.getElementById('ap-img').value = r.url; },
    });
    ImageUploader.mount(document.getElementById('ap-imgs-uploader'), {
      folder: 'products', multiple: true,
      onUploaded: (r) => {
        const ta = document.getElementById('ap-imgs');
        ta.value = [ta.value.trim(), r.url].filter(Boolean).join('\n');
      },
    });
  },

  async saveProduct() {
    const data = {
      name: document.getElementById('ap-name').value.trim(),
      category: document.getElementById('ap-category').value,
      brand: document.getElementById('ap-brand').value.trim(),
      price: Number(document.getElementById('ap-price').value) || 0,
      salePrice: Number(document.getElementById('ap-saleprice').value) || null,
      stock: Number(document.getElementById('ap-stock').value) || 0,
      imgUrl: document.getElementById('ap-img').value.trim(),
      images: (() => {
        const main = document.getElementById('ap-img').value.trim();
        const extra = document.getElementById('ap-imgs').value.split('\n').map(s => s.trim()).filter(Boolean).slice(0, 4);
        return [main, ...extra].filter(Boolean);
      })(),
      sizes: document.getElementById('ap-sizes').value.split(',').map(s => s.trim()).filter(Boolean),
      colors: document.getElementById('ap-colors').value.split(',').map(s => s.trim()).filter(Boolean),
      waist: document.getElementById('ap-waist').value.trim(),
      length: document.getElementById('ap-length').value.trim(),
      desc: document.getElementById('ap-desc').value.trim(),
      isNew: document.getElementById('ap-isnew').checked,
      onSale: document.getElementById('ap-onsale').checked,
      trending: document.getElementById('ap-trending').checked,
      bestSeller: document.getElementById('ap-bestseller').checked,
      hotDeal: document.getElementById('ap-hotdeal').checked,
      flashSale: document.getElementById('ap-flashsale').checked,
      comingSoon: document.getElementById('ap-comingsoon').checked,
      featured: document.getElementById('ap-featured').checked,
      hidden: document.getElementById('ap-hidden').checked,
    };
    if (!data.name || !data.category || !data.price) { showToast('Please fill in name, category, and price', 'error'); return; }
    let productId = this.editingId;
    if (this.editingId) {
      await DB.updateProduct(this.editingId, data);
      showToast('Product updated ✓', 'success');
      this.editingId = null;
    } else {
      const created = await DB.addProduct(data);
      productId = created?._docId || created?.id || null;
      showToast('Product added ✓', 'success');
    }
    // Low-stock alert: fires whenever a save leaves stock at or below the
    // threshold, whether that's a new product or an inventory edit.
    const LOW_STOCK_THRESHOLD = 5;
    if (productId && data.stock > 0 && data.stock <= LOW_STOCK_THRESHOLD) {
      Email.notifyLowStock(productId, data.name, data.stock).catch(() => {});
    }
    Products.init(); CatUI.render();
    this.renderView('products');
  },

  async toggleSale(id) {
    const p = DB.getProducts().find(p => (p._docId||p.id) === id);
    if (!p) return;
    await DB.updateProduct(id, { onSale: !p.onSale });
    Products.init();
    this.renderView('products');
  },

  async deleteProduct(id) {
    if (!confirm('Delete this product permanently?')) return;
    await DB.deleteProduct(id);
    Products.init(); CatUI.render();
    this.renderView('products');
    showToast('Product deleted', 'success');
  },

  renderCategories(el) {
    const cats = DB.getCategories();
    const topLevel = cats.filter(c => !c.parentId);
    // Order: top-level category followed immediately by its subcategories
    const ordered = [];
    topLevel.forEach(c => { ordered.push(c); cats.filter(s => s.parentId === (c.id||c._docId)).forEach(s => ordered.push(s)); });
    el.innerHTML = `<h2>Categories (${cats.length})</h2>
      <div class="cat-add-form"><div class="cat-form-row">
        <div class="admin-form-group"><label>Name</label><input id="cat-name" placeholder="e.g. Summer Dresses"></div>
        <div class="admin-form-group"><label>Icon</label><input id="cat-icon" placeholder="🌸"></div>
        <div class="admin-form-group"><label>Slug / ID</label><input id="cat-slug" placeholder="summer-dresses"></div>
        <div class="admin-form-group"><label>Image URL (shown on the main-page category card)</label><input id="cat-image" placeholder="https://…jpg — leave blank for auto image"></div>
        <div class="admin-form-group admin-span-full"><div id="cat-image-uploader"></div></div>
        <div class="admin-form-group"><label>Parent (optional)</label>
          <select id="cat-parent"><option value="">— Top Level —</option>${topLevel.map(c => `<option value="${c.id||c._docId}">${c.name}</option>`).join('')}</select>
        </div>
        <button class="btn btn-pink" onclick="Admin.addCategory()">Add</button>
      </div></div>
      <div style="margin:0 0 1rem"><button class="btn btn-glass" onclick="Admin.restoreDefaultImages()">Restore missing built-in images</button></div>
      <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Img</th><th>Icon</th><th>Name</th><th>Products</th><th>Actions</th></tr></thead><tbody>
      ${ordered.map(c => {
        const catId = c.id || c._docId;
        const count = DB.getProducts().filter(p => p.category === catId).length;
        const img = c.image || `https://picsum.photos/seed/${encodeURIComponent(catId)}/500/500`;
        return `<tr>
          <td><img src="${img}" alt="" onerror="this.src='https://picsum.photos/seed/${encodeURIComponent(catId)}/500/500'"></td>
          <td>${c.icon||'📦'}</td><td>${c.parentId ? '<span style="opacity:.5">— </span>' : ''}${c.name}</td><td>${count}</td>
          <td class="admin-actions">
            <button class="admin-btn admin-btn-edit" onclick="Admin.editCategory('${c._docId}')">Edit</button>
            <button class="admin-btn admin-btn-del" onclick="Admin.deleteCategory('${c._docId}', ${count})">Delete</button>
          </td>
        </tr>`;
      }).join('')}
      </tbody></table></div>`;
    ImageUploader.mount(document.getElementById('cat-image-uploader'), {
      folder: 'categories',
      onUploaded: (r) => { document.getElementById('cat-image').value = r.url; },
    });
  },

  async restoreDefaultImages() {
    try {
      if (DB.useFirebase) await DB.backfillCategoryImages();
      else DB._backfillLocalCategoryImages();
      showToast('Default images restored ✓', 'success');
      CatUI.render();
      this.renderView('categories');
    } catch (e) {
      showToast('Could not restore images — make sure you are signed in as admin', 'error');
      console.warn('[Admin] restoreDefaultImages failed:', e.message);
    }
  },

  // Google Photos / Drive share links, and similar "page" links, point to an
  // HTML viewer, not the actual image file — so they can never work as an
  // <img>/background-image source. Catch the common ones early with a clear
  // warning instead of letting the admin save a link that will always be blank.
  _looksLikeBadImageLink(url) {
    if (!url) return false;
    return /share\.google|photos\.app\.goo\.gl|drive\.google\.com|photos\.google\.com/i.test(url);
  },

  async addCategory() {
    const name = document.getElementById('cat-name').value.trim();
    const icon = document.getElementById('cat-icon').value.trim() || '📦';
    const image = document.getElementById('cat-image')?.value.trim() || null;
    const parentId = document.getElementById('cat-parent').value || null;
    let slug = document.getElementById('cat-slug').value.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
    if (!name) { showToast('Category name required', 'error'); return; }
    if (this._looksLikeBadImageLink(image)) { showToast('That looks like a Google Photos/Drive share link — it won\'t load as an image. Right-click the photo itself → "Copy image address", or host it on a site like Unsplash/Imgur.', 'error'); return; }
    if (!slug) slug = name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
    const cats = DB.getCategories();
    if (cats.find(c => (c.id||c._docId) === slug)) { showToast('A category with this slug already exists', 'error'); return; }
    await DB.addCategory({ id: slug, name, icon, image, order: cats.length + 1, parentId });
    showToast('Category added ✓', 'success');
    CatUI.render();
    this.renderView('categories');
  },

  editCategory(docId) {
    const cats = DB.getCategories();
    const c = cats.find(x => x._docId === docId);
    if (!c) return;
    const catId = c.id || c._docId;
    const topLevel = cats.filter(x => !x.parentId && x._docId !== docId);
    document.getElementById('cat-edit-modal-overlay')?.remove();
    const overlay = document.createElement('div');
    overlay.className = 'ds-modal-overlay';
    overlay.id = 'cat-edit-modal-overlay';
    const img = c.image || '';
    overlay.innerHTML = `
      <div class="ds-modal" style="max-width:480px;text-align:left">
        <button class="ds-modal-close" onclick="Admin.closeEditCategory()">&times;</button>
        <h2 style="font-family:var(--font-display);font-size:1.4rem;margin-bottom:1rem">Edit Category</h2>
        <div class="admin-form-group"><label>Name</label><input id="ec-name" value="${(c.name||'').replace(/"/g,'&quot;')}"></div>
        <div class="admin-form-group"><label>Icon</label><input id="ec-icon" value="${(c.icon||'').replace(/"/g,'&quot;')}" placeholder="🌸"></div>
        <div class="admin-form-group"><label>Image URL (shown on the main-page category card)</label><input id="ec-image" value="${img.replace(/"/g,'&quot;')}" placeholder="https://…jpg — leave blank for auto image"></div>
        <div class="admin-form-group"><div id="ec-image-uploader"></div></div>
        ${img ? `<div style="margin:.5rem 0"><img src="${img}" alt="" style="width:80px;height:80px;object-fit:cover;border-radius:8px" onerror="this.style.display='none'"></div>` : ''}
        <div class="admin-form-group"><label>Parent (optional)</label>
          <select id="ec-parent"><option value="">— Top Level —</option>${topLevel.map(t => `<option value="${t.id||t._docId}" ${c.parentId===(t.id||t._docId)?'selected':''}>${t.name}</option>`).join('')}</select>
        </div>
        <div style="display:flex;gap:.6rem;margin-top:1rem">
          <button class="btn btn-pink" onclick="Admin.saveEditCategory('${docId}')">Save</button>
          <button class="btn btn-glass" onclick="Admin.closeEditCategory()">Cancel</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    ImageUploader.mount(document.getElementById('ec-image-uploader'), {
      folder: 'categories',
      onUploaded: (r) => { document.getElementById('ec-image').value = r.url; },
    });
    requestAnimationFrame(() => overlay.classList.add('show'));
    overlay.addEventListener('click', e => { if (e.target === overlay) this.closeEditCategory(); });
  },

  closeEditCategory() {
    const overlay = document.getElementById('cat-edit-modal-overlay');
    if (!overlay) return;
    overlay.classList.remove('show');
    setTimeout(() => overlay.remove(), 250);
  },

  saveEditCategory(docId) {
    const name = document.getElementById('ec-name').value.trim();
    const icon = document.getElementById('ec-icon').value.trim() || '📦';
    const image = document.getElementById('ec-image').value.trim() || null;
    const parentId = document.getElementById('ec-parent').value || null;
    if (!name) { showToast('Category name required', 'error'); return; }
    if (this._looksLikeBadImageLink(image)) { showToast('That looks like a Google Photos/Drive share link — it won\'t load as an image. Right-click the photo itself → "Copy image address", or host it on a site like Unsplash/Imgur.', 'error'); return; }
    DB.updateCategory(docId, { name, icon, image, parentId }).then(() => {
      showToast('Category updated ✓', 'success');
      this.closeEditCategory();
      CatUI.render();
      this.renderView('categories');
    });
  },

  async deleteCategory(docId, productCount) {
    const msg = productCount > 0
      ? `This category has ${productCount} product(s). Deleting it will leave them uncategorized. Continue?`
      : 'Delete this category?';
    if (!confirm(msg)) return;
    await DB.deleteCategory(docId);
    CatUI.render();
    this.renderView('categories');
    showToast('Category deleted', 'success');
  },

  async renderOrders(el) {
    el.innerHTML = `<h2>Orders</h2><div id="orders-table-wrap"><div class="empty-state"><i class="fa-solid fa-spinner fa-spin" style="color:var(--pink-soft)"></i></div></div>`;
    const orders = await DB.getOrders();
    const wrap = document.getElementById('orders-table-wrap');
    if (!wrap) return;
    if (!orders.length) { wrap.innerHTML = `<div class="empty-state"><div class="icon">📦</div><h3>No orders yet</h3></div>`; return; }
    wrap.innerHTML = `
      <div style="display:flex;justify-content:flex-end;margin-bottom:.8rem">
        <button class="btn btn-outline btn-sm" style="color:#fff;border-color:rgba(255,255,255,.25)" onclick="Admin.downloadOrders()"><i class="fa-solid fa-download"></i> Download All (CSV)</button>
      </div>
      <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Order ID</th><th>Customer</th><th>Phone</th><th>Items</th><th>Total</th><th>Status</th><th>Payment</th><th>Date</th><th>Invoice</th></tr></thead><tbody>
      ${orders.map(o => `<tr>
        <td>#${(o.id||'').slice(-6).toUpperCase()}</td>
        <td>${escapeHtml(o.customerName||'-')}</td>
        <td>${escapeHtml(o.phone||'-')}</td>
        <td>${(o.items||[]).length} item(s)</td>
        <td>${CONFIG.CURRENCY_SYMBOL}${(o.total||0).toLocaleString()}</td>
        <td><select onchange="Admin.updateOrderStatus('${o.id}', this.value)">
          ${ORDER_STATUSES.map(s => `<option value="${s}" ${o.status===s?'selected':''}>${ORDER_STATUS_META[s].label}</option>`).join('')}
        </select></td>
        <td>${this.paymentCellHTML(o)}</td>
        <td>${formatOrderDate(o.createdAt)}</td>
        <td><button class="admin-btn admin-btn-edit" style="padding:.15rem .5rem;font-size:.7rem" onclick="Orders.downloadInvoice('${o.id}')">📄 Invoice</button></td>
      </tr>`).join('')}
      </tbody></table></div>`;
  },

  paymentCellHTML(o) {
    if (o.paymentMethod !== 'card') {
      return `<span style="font-size:.75rem;color:var(--charcoal-mid);text-transform:capitalize">${o.paymentMethod || 'cod'}</span>`;
    }
    const labels = {
      unpaid: ['Unpaid', '#c0392b'], created: ['Pending', '#b8860b'], processing: ['Processing', '#b8860b'],
      succeeded: ['Paid', '#2e7d32'], failed: ['Failed', '#c0392b'],
      refunded: ['Refunded', 'var(--charcoal-mid)'], partially_refunded: ['Partial refund', 'var(--charcoal-mid)'],
    };
    const [label, color] = labels[o.paymentStatus] || ['—', 'var(--charcoal-mid)'];
    const canRefund = o.paymentStatus === 'succeeded';
    return `<span style="font-size:.75rem;color:${color}">${label}</span>
      ${canRefund ? `<button class="admin-btn admin-btn-edit" style="margin-left:.4rem;padding:.15rem .5rem;font-size:.7rem" onclick="Admin.refundOrder('${o.id}')">Refund</button>` : ''}`;
  },

  async refundOrder(orderId) {
    if (!confirm('Issue a full refund for this order via Stripe? This cannot be undone.')) return;
    try {
      const headers = { 'Content-Type': 'application/json', ...(await Payments._authHeader()) };
      const res = await fetch(`${CONFIG.API_BASE_URL}/payments/${orderId}/refund`, { method: 'POST', headers, body: '{}' });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body?.error?.message || 'Refund failed');
      showToast('Refund issued ✓', 'success');
      this.renderView('orders');
    } catch (e) {
      showToast(e.message || 'Refund failed', 'error');
    }
  },

  async updateOrderStatus(orderId, status) {
    await DB.updateOrderStatus(orderId, status);
    showToast('Order status updated ✓', 'success');
    Email.notifyOrderStatus(orderId, status).catch(() => {}); // best-effort, non-blocking
  },

  async downloadOrders() {
    const orders = await DB.getOrders();
    const rows = [['Order ID','Customer','Phone','Address','Items','Total','Status','Date']];
    orders.forEach(o => {
      const itemsStr = (o.items||[]).map(i => `${i.name} (${i.size}/${i.color}) x${i.qty}`).join('; ');
      rows.push([(o.id||'').slice(-6).toUpperCase(), o.customerName||'', o.phone||'', (o.address||'').replace(/\n/g,' '), itemsStr, o.total||0, o.status||'', formatOrderDate(o.createdAt)]);
    });
    this._downloadCSV(rows, `darling-studio-orders-${Date.now()}.csv`);
  },

  async renderCustomers(el) {
    el.innerHTML = `<h2>Customers</h2><div id="customers-table-wrap"><div class="empty-state"><i class="fa-solid fa-spinner fa-spin" style="color:var(--pink-soft)"></i></div></div>`;
    const [users, orders] = await Promise.all([DB.getUsers(), DB.getOrders()]);
    this._customersCache = users; this._customerOrdersCache = orders;
    this._renderCustomersTable(users, orders);
  },

  _renderCustomersTable(users, orders) {
    const wrap = document.getElementById('customers-table-wrap');
    if (!wrap) return;
    wrap.innerHTML = `
      <div style="display:flex;justify-content:space-between;gap:.8rem;margin-bottom:.8rem;flex-wrap:wrap">
        <input id="cust-search" placeholder="Search by name, email, phone, or username..." style="max-width:340px" oninput="Admin.filterCustomers(this.value)">
        <button class="btn btn-outline btn-sm" style="color:#fff;border-color:rgba(255,255,255,.25)" onclick="Admin.downloadCustomers()"><i class="fa-solid fa-download"></i> Download All (CSV)</button>
      </div>
      ${!users.length ? `<div class="empty-state"><div class="icon">👥</div><h3>No customers yet</h3></div>` : `
      <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Name</th><th>Username</th><th>Email</th><th>Phone</th><th>Orders</th><th>Joined</th><th>Status</th><th>Actions</th></tr></thead><tbody id="cust-tbody">
      ${users.map(u => {
        const orderCount = orders.filter(o => o.userId === u.id).length;
        return `<tr>
          <td class="cust-name">${escapeHtml(u.fullName||'-')}</td><td>${escapeHtml(u.username||'-')}</td><td>${escapeHtml(u.email||'-')}</td><td>${escapeHtml(u.phone||'-')}</td>
          <td>${orderCount}</td><td>${formatOrderDate(u.joinedAt)}</td>
          <td>${u.suspended ? '<span style="color:#c0392b">Suspended</span>' : '<span style="color:#2e7d32">Active</span>'}</td>
          <td class="admin-actions">
            <button class="admin-btn admin-btn-edit" onclick="Admin.editCustomer('${u.id}')">Edit</button>
            <button class="admin-btn admin-btn-edit" onclick="Admin.toggleSuspendCustomer('${u.id}')">${u.suspended?'Unsuspend':'Suspend'}</button>
            <button class="admin-btn admin-btn-del" onclick="Admin.deleteCustomer('${u.id}')">Delete</button>
          </td>
        </tr>`;
      }).join('')}
      </tbody></table></div>`}`;
  },

  filterCustomers(term) {
    const q = (term||'').toLowerCase().trim();
    const users = this._customersCache || [];
    const filtered = !q ? users : users.filter(u =>
      (u.fullName||'').toLowerCase().includes(q) || (u.username||'').toLowerCase().includes(q) ||
      (u.email||'').toLowerCase().includes(q) || (u.phone||'').toLowerCase().includes(q));
    const tbody = document.getElementById('cust-tbody');
    if (!tbody) return;
    const orders = this._customerOrdersCache || [];
    tbody.innerHTML = filtered.map(u => {
      const orderCount = orders.filter(o => o.userId === u.id).length;
      return `<tr>
        <td class="cust-name">${escapeHtml(u.fullName||'-')}</td><td>${escapeHtml(u.username||'-')}</td><td>${escapeHtml(u.email||'-')}</td><td>${escapeHtml(u.phone||'-')}</td>
        <td>${orderCount}</td><td>${formatOrderDate(u.joinedAt)}</td>
        <td>${u.suspended ? '<span style="color:#c0392b">Suspended</span>' : '<span style="color:#2e7d32">Active</span>'}</td>
        <td class="admin-actions">
          <button class="admin-btn admin-btn-edit" onclick="Admin.editCustomer('${u.id}')">Edit</button>
          <button class="admin-btn admin-btn-edit" onclick="Admin.toggleSuspendCustomer('${u.id}')">${u.suspended?'Unsuspend':'Suspend'}</button>
          <button class="admin-btn admin-btn-del" onclick="Admin.deleteCustomer('${u.id}')">Delete</button>
        </td>
      </tr>`;
    }).join('') || '<tr><td colspan="8">No matching customers.</td></tr>';
  },

  editCustomer(uid) {
    const u = (this._customersCache||[]).find(x => x.id === uid);
    if (!u) return;
    const name = prompt('Full name:', u.fullName || '');
    if (name === null) return;
    const phone = prompt('Phone:', u.phone || '');
    if (phone === null) return;
    const email = prompt('Email:', u.email || '');
    if (email === null) return;
    DB.updateUser(uid, { fullName: name.trim(), phone: phone.trim(), email: email.trim() }).then(() => {
      showToast('Customer updated ✓', 'success');
      this.renderView('customers');
    });
  },

  async toggleSuspendCustomer(uid) {
    const users = await DB.getUsers();
    const u = users.find(x => x.id === uid);
    if (!u) return;
    await DB.updateUser(uid, { suspended: !u.suspended });
    showToast(u.suspended ? 'Customer unsuspended' : 'Customer suspended', 'success');
    this.renderView('customers');
  },

  async deleteCustomer(uid) {
    if (!confirm('Permanently delete this customer account?')) return;
    await DB.deleteUser(uid);
    showToast('Customer deleted', 'success');
    this.renderView('customers');
  },

  async renderReviews(el) {
    el.innerHTML = `<h2>Reviews</h2><div id="reviews-table-wrap"><div class="empty-state"><i class="fa-solid fa-spinner fa-spin" style="color:var(--pink-soft)"></i></div></div>`;
    const [reviews, products] = await Promise.all([DB.getAllReviews(), Promise.resolve(DB.getProducts())]);
    const wrap = document.getElementById('reviews-table-wrap');
    if (!wrap) return;
    if (!reviews.length) { wrap.innerHTML = `<div class="empty-state"><div class="icon">⭐</div><h3>No reviews yet</h3></div>`; return; }
    wrap.innerHTML = `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Product</th><th>Customer</th><th>Rating</th><th>Review</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      ${reviews.map(r => {
        const prod = products.find(p => (p._docId||p.id) === r.pid);
        return `<tr>
          <td>${prod?.name || r.pid}</td>
          <td>${escapeHtml(r.userName||'-')}</td>
          <td style="color:var(--gold-light)">${'★'.repeat(r.rating||0)}${'☆'.repeat(5-(r.rating||0))}</td>
          <td style="max-width:260px">${escapeHtml((r.text||'').slice(0,120))}</td>
          <td style="text-transform:capitalize">${r.status||'approved'}</td>
          <td class="admin-actions">
            ${r.status !== 'approved' ? `<button class="admin-btn admin-btn-sale" onclick="Admin.setReviewStatus('${r.id}','${r.pid}','approved')">Approve</button>` : `<button class="admin-btn admin-btn-edit" onclick="Admin.setReviewStatus('${r.id}','${r.pid}','hidden')">Hide</button>`}
            <button class="admin-btn admin-btn-del" onclick="Admin.deleteReview('${r.id}','${r.pid}')">Delete</button>
          </td>
        </tr>`;
      }).join('')}
      </tbody></table></div>`;
  },

  async setReviewStatus(id, pid, status) {
    await DB.setReviewStatus(id, status, pid);
    showToast('Review updated', 'success');
    this.renderView('reviews');
    Products.render(); Products.renderCarousel(); Products.renderPromoSections();
  },

  async deleteReview(id, pid) {
    if (!confirm('Delete this review permanently?')) return;
    await DB.deleteReview(id, pid);
    showToast('Review deleted', 'success');
    this.renderView('reviews');
    Products.render(); Products.renderCarousel(); Products.renderPromoSections();
  },

  async downloadCustomers() {
    const users = await DB.getUsers();
    const rows = [['Name','Username','Email','Phone','Address','Joined']];
    users.forEach(u => rows.push([u.fullName||'', u.username||'', u.email||'', u.phone||'', u.address||'', formatOrderDate(u.joinedAt)]));
    this._downloadCSV(rows, `darling-studio-customers-${Date.now()}.csv`);
  },

  // ════════════════════════════════════════════════
  // BANNER MANAGEMENT (homepage hero slider)
  // ════════════════════════════════════════════════
  async renderBanners(el) {
    el.innerHTML = `<h2>Banners (Homepage Slider)</h2><div id="banners-wrap"><div class="empty-state"><i class="fa-solid fa-spinner fa-spin" style="color:var(--pink-soft)"></i></div></div>`;
    const banners = (await DB.getBanners()).sort((a,b)=>(a.order||0)-(b.order||0));
    const wrap = document.getElementById('banners-wrap');
    if (!wrap) return;
    wrap.innerHTML = `
      <div class="cat-add-form"><h3 style="margin-bottom:.8rem">Add New Banner Slide</h3>
        <div class="admin-form-grid">
          <div class="admin-form-group admin-span-full"><label>Image URL</label><input id="bn-img" placeholder="https://..."></div>
          <div class="admin-form-group admin-span-full"><div id="bn-img-uploader"></div></div>
          <div class="admin-form-group"><label>Eyebrow Text</label><input id="bn-eyebrow" placeholder="✦ New Season Arrivals"></div>
          <div class="admin-form-group"><label>Button Label</label><input id="bn-badge" placeholder="Shop the Drop"></div>
          <div class="admin-form-group admin-span-full"><label>Title</label><input id="bn-title" placeholder="Dress Your Best Self"></div>
          <div class="admin-form-group admin-span-full"><label>Subtitle</label><input id="bn-sub" placeholder="Short supporting line..."></div>
          <div class="admin-form-group"><label>Button Link (optional URL)</label><input id="bn-link" placeholder="https://... or leave blank"></div>
          <div class="admin-form-group"><label>Order</label><input type="number" id="bn-order" value="${banners.length+1}"></div>
        </div>
        <button class="btn btn-pink" style="margin-top:.8rem" onclick="Admin.addBanner()">Add Banner</button>
      </div>
      <div class="admin-table-wrap" style="margin-top:1.2rem"><table class="admin-table"><thead><tr><th>Img</th><th>Title</th><th>Order</th><th>Active</th><th>Actions</th></tr></thead><tbody>
      ${banners.map(b => `<tr>
        <td><img src="${b.bg}" alt="" style="width:70px;height:44px;object-fit:cover;border-radius:6px"></td>
        <td>${b.title||''}</td>
        <td>${b.order||0}</td>
        <td>${b.active !== false ? '<span style="color:#2e7d32">Active</span>' : '<span style="color:#c0392b">Hidden</span>'}</td>
        <td class="admin-actions">
          <button class="admin-btn admin-btn-edit" onclick="Admin.toggleBannerActive('${b._docId}', ${b.active !== false})">${b.active !== false ? 'Hide' : 'Show'}</button>
          <button class="admin-btn admin-btn-del" onclick="Admin.deleteBanner('${b._docId}')">Delete</button>
        </td>
      </tr>`).join('') || '<tr><td colspan="5">No banners yet.</td></tr>'}
      </tbody></table></div>`;
    ImageUploader.mount(document.getElementById('bn-img-uploader'), {
      folder: 'banners',
      onUploaded: (r) => { document.getElementById('bn-img').value = r.url; },
    });
  },

  async addBanner() {
    const bg = document.getElementById('bn-img').value.trim();
    const title = document.getElementById('bn-title').value.trim();
    if (!bg || !title) { showToast('Image URL and Title are required', 'error'); return; }
    await DB.addBanner({
      bg, title,
      eyebrow: document.getElementById('bn-eyebrow').value.trim(),
      badge: document.getElementById('bn-badge').value.trim() || 'Shop Now',
      sub: document.getElementById('bn-sub').value.trim(),
      link: document.getElementById('bn-link').value.trim(),
      order: Number(document.getElementById('bn-order').value) || 1,
      active: true,
    });
    showToast('Banner added ✓', 'success');
    this.renderView('banners');
    Hero.init();
  },

  async toggleBannerActive(docId, currentlyActive) {
    await DB.updateBanner(docId, { active: !currentlyActive });
    this.renderView('banners');
    Hero.init();
  },

  async deleteBanner(docId) {
    if (!confirm('Delete this banner slide?')) return;
    await DB.deleteBanner(docId);
    showToast('Banner deleted', 'success');
    this.renderView('banners');
    Hero.init();
  },

  // ════════════════════════════════════════════════
  // COUPON MANAGEMENT
  // ════════════════════════════════════════════════
  async renderCoupons(el) {
    el.innerHTML = `<h2>Coupons</h2><div id="coupons-wrap"><div class="empty-state"><i class="fa-solid fa-spinner fa-spin" style="color:var(--pink-soft)"></i></div></div>`;
    const coupons = await DB.getCoupons();
    const wrap = document.getElementById('coupons-wrap');
    if (!wrap) return;
    wrap.innerHTML = `
      <div class="cat-add-form"><h3 style="margin-bottom:.8rem">Create Coupon</h3>
        <div class="admin-form-grid">
          <div class="admin-form-group"><label>Code</label><input id="cp-code" placeholder="e.g. WELCOME10" style="text-transform:uppercase"></div>
          <div class="admin-form-group"><label>Type</label>
            <select id="cp-type"><option value="percent">Percentage (%)</option><option value="fixed">Fixed Amount (${CONFIG.CURRENCY_SYMBOL})</option></select>
          </div>
          <div class="admin-form-group"><label>Value</label><input type="number" id="cp-value" placeholder="e.g. 10"></div>
          <div class="admin-form-group"><label>Min. Order Amount</label><input type="number" id="cp-min" placeholder="0" value="0"></div>
          <div class="admin-form-group"><label>Expiry Date</label><input type="date" id="cp-expiry"></div>
          <div class="admin-form-group"><label>Usage Limit</label><input type="number" id="cp-limit" placeholder="Leave blank for unlimited"></div>
        </div>
        <button class="btn btn-pink" style="margin-top:.8rem" onclick="Admin.addCoupon()">Create Coupon</button>
      </div>
      <div class="admin-table-wrap" style="margin-top:1.2rem"><table class="admin-table"><thead><tr><th>Code</th><th>Discount</th><th>Min Order</th><th>Expiry</th><th>Used</th><th>Limit</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      ${coupons.map(c => {
        const expired = c.expiry && new Date(c.expiry) < new Date();
        const limitReached = c.limit && (c.used||0) >= c.limit;
        const status = (c.active === false) ? 'Disabled' : expired ? 'Expired' : limitReached ? 'Limit Reached' : 'Active';
        return `<tr>
          <td><strong>${c.code}</strong></td>
          <td>${c.type === 'percent' ? c.value+'%' : CONFIG.CURRENCY_SYMBOL+(c.value||0).toLocaleString()}</td>
          <td>${CONFIG.CURRENCY_SYMBOL}${(c.min||0).toLocaleString()}</td>
          <td>${c.expiry || '—'}</td>
          <td>${c.used||0}</td>
          <td>${c.limit || '∞'}</td>
          <td style="color:${status==='Active'?'#2e7d32':'#c0392b'}">${status}</td>
          <td class="admin-actions">
            <button class="admin-btn admin-btn-edit" onclick="Admin.toggleCouponActive('${c._docId}', ${c.active !== false})">${c.active !== false ? 'Disable' : 'Enable'}</button>
            <button class="admin-btn admin-btn-del" onclick="Admin.deleteCoupon('${c._docId}')">Delete</button>
          </td>
        </tr>`;
      }).join('') || '<tr><td colspan="8">No coupons yet.</td></tr>'}
      </tbody></table></div>`;
  },

  async addCoupon() {
    const code = document.getElementById('cp-code').value.trim().toUpperCase();
    const value = Number(document.getElementById('cp-value').value) || 0;
    if (!code || !value) { showToast('Code and value are required', 'error'); return; }
    const coupons = await DB.getCoupons();
    if (coupons.find(c => (c.code||'').toUpperCase() === code)) { showToast('A coupon with this code already exists', 'error'); return; }
    await DB.addCoupon({
      code,
      type: document.getElementById('cp-type').value,
      value,
      min: Number(document.getElementById('cp-min').value) || 0,
      expiry: document.getElementById('cp-expiry').value || null,
      limit: Number(document.getElementById('cp-limit').value) || null,
      active: true,
    });
    showToast('Coupon created ✓', 'success');
    this.renderView('coupons');
  },

  async toggleCouponActive(docId, currentlyActive) {
    await DB.updateCoupon(docId, { active: !currentlyActive });
    this.renderView('coupons');
  },

  async deleteCoupon(docId) {
    if (!confirm('Delete this coupon?')) return;
    await DB.deleteCoupon(docId);
    showToast('Coupon deleted', 'success');
    this.renderView('coupons');
  },

  // ════════════════════════════════════════════════
  // BRAND MANAGEMENT
  // ════════════════════════════════════════════════
  async renderNewsletter(el) {
    el.innerHTML = `<h2>Newsletter</h2>
      <p style="color:var(--charcoal-mid);font-size:.85rem;margin-bottom:1rem">Sends to everyone who's signed up via the storefront's newsletter form. Delivery happens in the background — sending doesn't block this page.</p>
      <div class="admin-form-grid">
        <div class="admin-form-group"><label>Type</label>
          <select id="nl-kind"><option value="newsletter">Newsletter Update</option><option value="promotional">Promotional / Sale</option></select>
        </div>
        <div class="admin-form-group"><label>Subject</label><input id="nl-subject" placeholder="This week at The Darling Studio…"></div>
        <div class="admin-form-group" id="nl-headline-group" style="display:none"><label>Headline (promotional only)</label><input id="nl-headline" placeholder="20% Off Everything This Weekend"></div>
        <div class="admin-form-group admin-span-full"><label>Content (HTML)</label><textarea id="nl-content" rows="8" placeholder="&lt;p&gt;Hi there! Here's what's new…&lt;/p&gt;"></textarea></div>
        <div class="admin-form-group" id="nl-cta-label-group" style="display:none"><label>Button Label</label><input id="nl-cta-label" placeholder="Shop the Sale"></div>
        <div class="admin-form-group" id="nl-cta-url-group" style="display:none"><label>Button Link</label><input id="nl-cta-url" placeholder="https://…"></div>
      </div>
      <div style="display:flex;gap:.6rem;margin-top:1.2rem">
        <button class="btn btn-pink" onclick="Admin.sendNewsletter()">Send</button>
      </div>
      <hr style="margin:1.6rem 0;border:none;border-top:1px solid rgba(255,182,193,.15)">
      <h3 style="margin-bottom:.8rem">Subscribers</h3>
      <div id="nl-subscribers">Loading…</div>`;
    const kindSel = document.getElementById('nl-kind');
    kindSel.addEventListener('change', () => {
      const isPromo = kindSel.value === 'promotional';
      document.getElementById('nl-headline-group').style.display = isPromo ? 'block' : 'none';
      document.getElementById('nl-cta-label-group').style.display = isPromo ? 'block' : 'none';
      document.getElementById('nl-cta-url-group').style.display = isPromo ? 'block' : 'none';
    });
    this.loadNewsletterSubscribers();
  },

  async loadNewsletterSubscribers() {
    const listEl = document.getElementById('nl-subscribers');
    try {
      const { items } = await this._adminFetch('GET', '/admin/newsletter/subscribers');
      if (!items.length) { listEl.innerHTML = '<p style="color:var(--charcoal-mid);font-size:.85rem">No subscribers yet.</p>'; return; }
      listEl.innerHTML = `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Email</th><th>Actions</th></tr></thead><tbody>
        ${items.map(s => `<tr><td>${escapeHtml(s.email||'')}</td><td><button class="admin-btn admin-btn-delete" onclick="Admin.removeSubscriber('${s.id}')">Remove</button></td></tr>`).join('')}
      </tbody></table></div>`;
    } catch (e) {
      listEl.innerHTML = `<p style="color:var(--charcoal-mid);font-size:.85rem">Subscriber list needs the backend to be configured.</p>`;
    }
  },

  async removeSubscriber(id) {
    try {
      await this._adminFetch('DELETE', `/admin/newsletter/subscribers/${id}`);
      showToast('Subscriber removed', 'success');
      this.loadNewsletterSubscribers();
    } catch (e) {
      showToast(e.message || 'Could not remove subscriber', 'error');
    }
  },

  async sendNewsletter() {
    const kind = document.getElementById('nl-kind').value;
    const subject = document.getElementById('nl-subject').value.trim();
    const contentHtml = document.getElementById('nl-content').value.trim();
    if (!subject || !contentHtml) { showToast('Subject and content are required', 'error'); return; }
    const payload = { kind, subject, contentHtml };
    if (kind === 'promotional') {
      payload.headline = document.getElementById('nl-headline').value.trim() || subject;
      payload.ctaLabel = document.getElementById('nl-cta-label').value.trim() || undefined;
      payload.ctaUrl = document.getElementById('nl-cta-url').value.trim() || undefined;
    }
    try {
      const result = await Email.sendNewsletter(payload);
      if (!result.queued) showToast('No newsletter subscribers yet', 'default');
      else showToast(`Queued for ${result.queued} subscriber(s) ✓`, 'success');
    } catch (e) {
      showToast(e.message || 'Could not send newsletter', 'error');
    }
  },

  async _adminFetch(method, path, body) {
    const headers = { ...(await Orders._authHeader()) };
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const res = await fetch(`${CONFIG.API_BASE_URL}${path}`, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.error?.message || `Request failed (${res.status})`);
    }
    return res.status === 204 ? null : res.json().catch(() => ({}));
  },

  async renderReturns(el) {
    el.innerHTML = `<h2>Return Requests</h2><div id="returns-list">Loading…</div>`;
    try {
      const { items } = await this._adminFetch('GET', '/admin/return-requests');
      const listEl = document.getElementById('returns-list');
      if (!items.length) { listEl.innerHTML = `<div class="empty-state"><div class="icon">↩</div><h3>No return requests</h3></div>`; return; }
      listEl.innerHTML = `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Order</th><th>Reason</th><th>Status</th><th>Actions</th></tr></thead><tbody>
        ${items.map(r => `<tr>
          <td>#${(r.orderId||'').slice(-6).toUpperCase()}</td>
          <td>${escapeHtml(r.reason||'')}</td>
          <td style="text-transform:capitalize">${r.status}</td>
          <td>${r.status === 'requested' ? `
            <button class="admin-btn admin-btn-edit" style="padding:.15rem .5rem;font-size:.7rem" onclick="Admin.decideReturn('${r.id}','approved')">Approve + Refund</button>
            <button class="admin-btn admin-btn-delete" style="padding:.15rem .5rem;font-size:.7rem" onclick="Admin.decideReturn('${r.id}','rejected')">Reject</button>
          ` : '—'}</td>
        </tr>`).join('')}
      </tbody></table></div>`;
    } catch (e) {
      document.getElementById('returns-list').innerHTML = `<p style="color:#c0392b">${e.message || 'Could not load return requests'}</p>`;
    }
  },

  async decideReturn(id, decision) {
    const refund = decision === 'approved' && confirm('Also issue a refund via Stripe for this order?');
    try {
      await this._adminFetch('POST', `/admin/return-requests/${id}/decision`, { decision, refund });
      showToast(`Request ${decision} ✓`, 'success');
      this.renderView('returns');
    } catch (e) {
      showToast(e.message || 'Could not update request', 'error');
    }
  },

  async renderSupport(el) {
    el.innerHTML = `<h2>Support Tickets</h2><div id="support-list">Loading…</div>`;
    try {
      const { items } = await this._adminFetch('GET', '/admin/support/tickets');
      const listEl = document.getElementById('support-list');
      if (!items.length) { listEl.innerHTML = `<div class="empty-state"><div class="icon">💬</div><h3>No support tickets</h3></div>`; return; }
      listEl.innerHTML = items.map(t => `
        <div class="order-history-item">
          <h4>${escapeHtml(t.subject)} <span style="font-family:var(--font-ui);font-size:.7rem;color:var(--charcoal-mid);text-transform:capitalize">— ${t.status}</span></h4>
          <p>${escapeHtml(t.name||'')} · ${escapeHtml(t.email||'')}${t.orderId ? ` · Order #${t.orderId.slice(-6).toUpperCase()}` : ''}</p>
          <p>${escapeHtml(t.message)}</p>
          ${(t.replies||[]).map(r => `<p style="padding-left:1rem;border-left:2px solid var(--pink-mid);margin-top:.4rem"><em>${r.fromAdmin ? 'You' : 'Customer'}:</em> ${escapeHtml(r.message)}</p>`).join('')}
          ${t.status !== 'closed' ? `
          <div style="display:flex;gap:.5rem;margin-top:.6rem">
            <input id="reply-${t.id}" placeholder="Type a reply…" style="flex:1">
            <button class="btn btn-pink" style="padding:.4rem 1rem;font-size:.78rem" onclick="Admin.replyTicket('${t.id}')">Reply</button>
            <button class="btn btn-outline" style="padding:.4rem 1rem;font-size:.78rem" onclick="Admin.closeTicket('${t.id}')">Close</button>
          </div>` : ''}
        </div>`).join('');
    } catch (e) {
      document.getElementById('support-list').innerHTML = `<p style="color:#c0392b">${e.message || 'Could not load support tickets'}</p>`;
    }
  },

  async replyTicket(id) {
    const input = document.getElementById(`reply-${id}`);
    const message = input?.value.trim();
    if (!message) return;
    try {
      await this._adminFetch('POST', `/admin/support/tickets/${id}/reply`, { message });
      showToast('Reply sent ✓', 'success');
      this.renderView('support');
    } catch (e) {
      showToast(e.message || 'Could not send reply', 'error');
    }
  },

  async closeTicket(id) {
    try {
      await this._adminFetch('POST', `/admin/support/tickets/${id}/close`);
      showToast('Ticket closed', 'success');
      this.renderView('support');
    } catch (e) {
      showToast(e.message || 'Could not close ticket', 'error');
    }
  },

  async renderBrands(el) {
    el.innerHTML = `<h2>Brands</h2><div id="brands-wrap"><div class="empty-state"><i class="fa-solid fa-spinner fa-spin" style="color:var(--pink-soft)"></i></div></div>`;
    const brands = await DB.getBrands();
    const wrap = document.getElementById('brands-wrap');
    if (!wrap) return;
    wrap.innerHTML = `
      <div class="cat-add-form"><div style="display:flex;gap:.7rem;align-items:end;flex-wrap:wrap">
        <div class="admin-form-group" style="flex:1;min-width:200px"><label>Brand Name</label><input id="brd-name" placeholder="e.g. Darling Label"></div>
        <button class="btn btn-pink" onclick="Admin.addBrand()">Add</button>
      </div></div>
      <div class="admin-table-wrap" style="margin-top:1rem"><table class="admin-table"><thead><tr><th>Name</th><th>Products</th><th>Actions</th></tr></thead><tbody>
      ${brands.map(b => {
        const count = DB.getProducts().filter(p => p.brand === b.name).length;
        return `<tr><td>${b.name}</td><td>${count}</td><td class="admin-actions"><button class="admin-btn admin-btn-del" onclick="Admin.deleteBrand('${b._docId}', ${count})">Delete</button></td></tr>`;
      }).join('') || '<tr><td colspan="3">No brands yet.</td></tr>'}
      </tbody></table></div>`;
  },

  async addBrand() {
    const name = document.getElementById('brd-name').value.trim();
    if (!name) { showToast('Brand name required', 'error'); return; }
    const brands = await DB.getBrands();
    if (brands.find(b => b.name.toLowerCase() === name.toLowerCase())) { showToast('Brand already exists', 'error'); return; }
    await DB.addBrand({ name });
    showToast('Brand added ✓', 'success');
    this.renderView('brands');
  },

  async deleteBrand(docId, count) {
    if (count > 0 && !confirm(`${count} product(s) use this brand. Delete anyway?`)) return;
    if (count === 0 && !confirm('Delete this brand?')) return;
    await DB.deleteBrand(docId);
    showToast('Brand deleted', 'success');
    this.renderView('brands');
  },

  _downloadCSV(rows, filename) {
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  },
};

// ── APP (routing, bootstrap, checkout modal) ──────
const App = {
  _mainInited: false,
  saleCountdownTimer: null,

  async init() {
    try {
      Auth.init();
      DB.init(); // populates local data synchronously, syncs Firebase in background

      const saved = this._restoreSession();
      if (saved) window._currentUser = saved;

      if (window._currentUser?.role === 'admin') {
        Router.go('admin-page');
        document.getElementById('admin-auth')?.classList.add('hidden');
        document.getElementById('admin-dashboard')?.classList.remove('hidden');
        Admin.verified = true;
        Admin.renderView('dashboard');
      } else {
        // Browsing never requires an account — customers land straight on the
        // homepage whether or not they're signed in. `launchMain` already
        // adapts the navbar (profile icon vs. name) based on `_currentUser`.
        await this.launchMain();
      }
    } catch (err) {
      // Never let a startup error strand the visitor on the sign-in page —
      // always fall back to the public homepage.
      console.error('App.init error, falling back to homepage:', err);
      try { await this.launchMain(); } catch (e2) { console.error('launchMain fallback also failed:', e2); }
    } finally {
      this._hideLoader();
      this._initScrollReveal();
      this._bindMisc();
      window.AppReady = true;
    }
  },

  _saveSession(user, remember = true) {
    try {
      if (remember) { localStorage.setItem('ds_session', JSON.stringify(user)); sessionStorage.removeItem('ds_session'); }
      else          { sessionStorage.setItem('ds_session', JSON.stringify(user)); localStorage.removeItem('ds_session'); }
    } catch(e) {}
  },
  _clearSession() { try { localStorage.removeItem('ds_session'); sessionStorage.removeItem('ds_session'); } catch(e) {} },
  _restoreSession() {
    try { return JSON.parse(localStorage.getItem('ds_session') || sessionStorage.getItem('ds_session') || 'null'); }
    catch(e) { return null; }
  },

  _hideLoader() {
    const loader = document.getElementById('global-loader');
    if (!loader) return;
    loader.classList.add('fade-out');
    setTimeout(() => loader.remove(), 500);
  },

  async launchMain() {
    Router.go('main-website');
    this._updateNavForUser();
    if (window._currentUser) { try { await syncWishlistCache(); } catch(e) {} }
    if (!this._mainInited) { Hero.init(); this._mainInited = true; }
    CatUI.render();
    Products.init();
    Cart.init();
    this._startSaleCountdown();
    // If checkout was interrupted to require sign-in, resume it now with the
    // same items rather than making the customer re-add everything.
    if (window._currentUser?.id && this._pendingCheckoutItems) {
      const items = this._pendingCheckoutItems;
      this._pendingCheckoutItems = null;
      this._openCheckoutModal(items);
    }
  },

  _updateNavForUser() {
    const btn = document.getElementById('admin-return-btn');
    if (btn) btn.classList.toggle('show', window._currentUser?.role === 'admin');
  },

  showHome() {
    if (Router.current === 'main-website') { Router.go('main-website'); window.scrollTo({ top:0, behavior:'smooth' }); }
    else this.launchMain();
    document.getElementById('mobile-nav')?.classList.remove('show');
    document.getElementById('hamburger-btn')?.classList.remove('open');
  },

  scrollTo(id) {
    if (Router.current !== 'main-website') { this.showHome(); setTimeout(() => this._doScroll(id), 350); }
    else this._doScroll(id);
    document.getElementById('mobile-nav')?.classList.remove('show');
    document.getElementById('hamburger-btn')?.classList.remove('open');
  },
  _doScroll(id) { document.getElementById(id)?.scrollIntoView({ behavior:'smooth', block:'start' }); },

  showAdmin() {
    Router.go('admin-page');
    if (window._currentUser?.role === 'admin') {
      document.getElementById('admin-auth')?.classList.add('hidden');
      document.getElementById('admin-dashboard')?.classList.remove('hidden');
      Admin.verified = true;
      Admin.renderView(Admin.currentView || 'dashboard');
    } else {
      document.getElementById('admin-auth')?.classList.remove('hidden');
      document.getElementById('admin-dashboard')?.classList.add('hidden');
    }
  },

  showCart() {
    Router.go('cart-page');
    Cart.renderPage();
    document.getElementById('mobile-nav')?.classList.remove('show');
  },

  showProfile() {
    if (!window._currentUser) { showToast('Please sign in to view your profile 🌸', 'error'); Router.go('signin-page'); return; }
    Router.go('profile-page');
    Profile.init();
    document.getElementById('mobile-nav')?.classList.remove('show');
  },

  async showCheckout() {
    const cart = await DB.getCart();
    if (!cart.length) { showToast('Your cart is empty', 'error'); return; }
    let selected = cart;
    const rows = document.querySelectorAll('#cart-items-list .cart-item');
    if (rows.length) {
      const checkedKeys = [...rows]
        .filter(r => r.querySelector('.cart-item-chk')?.checked)
        .map(r => `${r.dataset.pid}|${r.dataset.size}|${r.dataset.color}`);
      if (checkedKeys.length) selected = cart.filter(i => checkedKeys.includes(`${i.pid}|${i.size}|${i.color}`));
    }
    if (!selected.length) { showToast('Please select at least one item', 'error'); return; }
    this._openCheckoutModal(selected);
  },

  _openCheckoutModal(items) {
    // Orders now require an account — this is what lets a customer see,
    // track, and self-cancel their own orders later (like any real shop).
    // Remember what they were buying so checkout resumes automatically
    // right after they sign in or create an account.
    if (!window._currentUser?.id) {
      this._pendingCheckoutItems = items;
      showToast('Please sign in or create a quick account to place your order 🌸', 'default');
      Router.go('signin-page');
      return;
    }
    const products = DB.getProducts();
    const lines = items.map(it => {
      const prod = products.find(p => (p._docId||p.id) === it.pid);
      const price = prod ? (prod.onSale && prod.salePrice ? prod.salePrice : prod.price) : (it.price || 0);
      return { ...it, name: prod?.name || it.name, sku: prod?.sku || it.sku || '', price };
    });
    const total = lines.reduce((s,i) => s + i.price*i.qty, 0);
    const u = window._currentUser || {};
    document.getElementById('checkout-modal-overlay')?.remove();
    const overlay = document.createElement('div');
    overlay.className = 'ds-modal-overlay';
    overlay.id = 'checkout-modal-overlay';
    overlay.innerHTML = `
      <div class="ds-modal">
        <button class="ds-modal-close" onclick="App.closeCheckout()">&times;</button>
        <h2 style="font-family:var(--font-display);font-size:1.6rem;margin-bottom:.3rem">Confirm Your Order</h2>
        <p class="sub" style="font-family:var(--font-ui);color:var(--charcoal-mid);font-size:.85rem;margin-bottom:1rem">Review your items and enter delivery details.</p>
        <div class="checkout-items">
          ${lines.map(i => `<div class="checkout-line"><span>${i.name} (${i.size}/${i.color}) × ${i.qty}</span><span>${CONFIG.CURRENCY_SYMBOL}${(i.price*i.qty).toLocaleString()}</span></div>`).join('')}
        </div>
        <div class="form-row" style="align-items:flex-end">
          <div class="form-group" style="flex:1"><label>Coupon Code <span class="optional-label">(optional)</span></label><input id="co-coupon" placeholder="e.g. WELCOME10" style="text-transform:uppercase"></div>
          <button type="button" class="btn btn-outline" style="margin-bottom:1rem" onclick="App.applyCoupon()">Apply</button>
        </div>
        <div id="co-coupon-msg" style="font-size:.8rem;margin:-.6rem 0 .6rem"></div>
        <div id="co-totals">
          <div class="checkout-total-row"><span>Total</span><span>${CONFIG.CURRENCY_SYMBOL}${total.toLocaleString()}</span></div>
        </div>
        <div class="form-group"><label>Full Name *</label><input id="co-name" value="${u.fullName||''}" placeholder="Your full name" maxlength="60"><span class="form-error" id="co-name-err"></span></div>
        <div class="form-row">
          <div class="form-group"><label>Phone Number *</label><input id="co-phone" value="${u.phone||''}" placeholder="03XX XXXXXXX" maxlength="20"><span class="form-error" id="co-phone-err"></span></div>
          <div class="form-group"><label>Email <span class="optional-label">(optional)</span></label><input type="email" id="co-email" value="${u.email||''}" placeholder="you@email.com" maxlength="120"><span class="form-error" id="co-email-err"></span></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Province *</label>
            <select id="co-province">
              <option value="">— Select Province —</option>
              ${['Punjab','Sindh','Khyber Pakhtunkhwa','Balochistan','Gilgit-Baltistan','Azad Jammu & Kashmir','Islamabad Capital Territory'].map(p => `<option value="${p}">${p}</option>`).join('')}
            </select>
            <span class="form-error" id="co-province-err"></span>
          </div>
          <div class="form-group"><label>City *</label><input id="co-city" placeholder="e.g. Karachi" maxlength="50"><span class="form-error" id="co-city-err"></span></div>
        </div>
        <div class="form-group"><label>Complete Address *</label><textarea id="co-address" rows="2" placeholder="House #, street, area" maxlength="200">${u.address||''}</textarea><span class="form-error" id="co-address-err"></span></div>
        <textarea class="order-msg-box" id="co-note" placeholder="Delivery instructions (optional)" maxlength="300"></textarea>
        <div class="form-group">
          <label>Payment Method</label>
          <div id="co-payment-methods" style="display:flex;flex-direction:column;gap:.5rem">
            <label style="display:flex;align-items:center;gap:.5rem;font-weight:400;cursor:pointer">
              <input type="radio" name="co-payment" value="cod" checked style="width:auto"> Cash on Delivery
            </label>
            <label style="display:flex;align-items:center;gap:.5rem;font-weight:400;cursor:pointer">
              <input type="radio" name="co-payment" value="whatsapp" style="width:auto"> Order via WhatsApp
            </label>
            <label id="co-payment-card-label" style="display:none;align-items:center;gap:.5rem;font-weight:400;cursor:pointer">
              <input type="radio" name="co-payment" value="card" style="width:auto"> Pay by Card
            </label>
          </div>
        </div>
        <div id="co-form-err" class="auth-error"></div>
        <button class="btn btn-pink btn-full" onclick="Checkout.submit()">Place Order</button>
      </div>`;
    document.body.appendChild(overlay);
    this._checkoutItems = lines;
    this._checkoutSubtotal = total;
    this._checkoutTotal = total;
    this._appliedCoupon = null;
    // Card option only appears once the backend confirms it's actually
    // wired up and charging in the store's own currency — see Payments
    // .isCardAvailable(). Never shown by default (no backend running,
    // fresh install, etc.), so nothing here can break the existing
    // COD/WhatsApp flow if the backend is absent.
    Payments.isCardAvailable().then((available) => {
      if (available) document.getElementById('co-payment-card-label').style.display = 'flex';
    });
    requestAnimationFrame(() => overlay.classList.add('show'));
  },

  async applyCoupon() {
    const input = document.getElementById('co-coupon');
    const msgEl = document.getElementById('co-coupon-msg');
    const code = (input?.value || '').trim().toUpperCase();
    if (!code) { if (msgEl) { msgEl.textContent = 'Enter a coupon code first.'; msgEl.style.color = '#c0392b'; } return; }
    const coupons = await DB.getCoupons();
    const c = coupons.find(x => (x.code||'').toUpperCase() === code);
    const subtotal = this._checkoutSubtotal || 0;
    const fail = (msg) => { if (msgEl) { msgEl.textContent = msg; msgEl.style.color = '#c0392b'; } this._appliedCoupon = null; this._checkoutTotal = subtotal; this._renderCheckoutTotals(); };
    if (!c) return fail('Invalid coupon code.');
    if (c.active === false) return fail('This coupon is no longer active.');
    if (c.expiry && new Date(c.expiry) < new Date()) return fail('This coupon has expired.');
    if (c.limit && (c.used||0) >= c.limit) return fail('This coupon has reached its usage limit.');
    if (c.min && subtotal < c.min) return fail(`Minimum order of ${CONFIG.CURRENCY_SYMBOL}${c.min.toLocaleString()} required for this coupon.`);
    const discount = c.type === 'percent' ? Math.round(subtotal * (c.value/100)) : Math.min(c.value, subtotal);
    this._appliedCoupon = c;
    this._checkoutTotal = Math.max(0, subtotal - discount);
    if (msgEl) { msgEl.textContent = `Coupon "${c.code}" applied — you saved ${CONFIG.CURRENCY_SYMBOL}${discount.toLocaleString()}!`; msgEl.style.color = '#2e7d32'; }
    this._renderCheckoutTotals();
  },

  _renderCheckoutTotals() {
    const el = document.getElementById('co-totals');
    if (!el) return;
    const subtotal = this._checkoutSubtotal || 0;
    const total = this._checkoutTotal ?? subtotal;
    const discount = subtotal - total;
    el.innerHTML = `
      ${discount > 0 ? `<div class="checkout-total-row" style="font-size:.85rem;color:var(--charcoal-mid)"><span>Subtotal</span><span>${CONFIG.CURRENCY_SYMBOL}${subtotal.toLocaleString()}</span></div>
      <div class="checkout-total-row" style="font-size:.85rem;color:#2e7d32"><span>Discount (${this._appliedCoupon?.code||''})</span><span>-${CONFIG.CURRENCY_SYMBOL}${discount.toLocaleString()}</span></div>` : ''}
      <div class="checkout-total-row"><span>Total</span><span>${CONFIG.CURRENCY_SYMBOL}${total.toLocaleString()}</span></div>`;
  },

  closeCheckout() { document.getElementById('checkout-modal-overlay')?.remove(); },

  _showOrderConfirmation(order, orderId) {
    document.getElementById('checkout-modal-overlay')?.remove();
    document.getElementById('order-confirm-overlay')?.remove();
    const overlay = document.createElement('div');
    overlay.className = 'ds-modal-overlay';
    overlay.id = 'order-confirm-overlay';
    const shortId = (orderId || '').slice(-6).toUpperCase();
    overlay.innerHTML = `
      <div class="ds-modal" style="text-align:center">
        <div style="font-size:3rem;color:var(--pink-mid);margin-bottom:.5rem"><i class="fa-solid fa-circle-check"></i></div>
        <h2 style="font-family:var(--font-display);font-size:1.6rem;margin-bottom:.3rem">Order Confirmed!</h2>
        <p class="sub" style="font-family:var(--font-ui);color:var(--charcoal-mid);font-size:.9rem;margin-bottom:1rem">
          Thank you, ${escapeHtml(order.customerName)}. Your order <strong>#${shortId}</strong> has been placed.
        </p>
        ${order.couponCode ? `<div class="checkout-total-row" style="font-size:.85rem;color:#2e7d32"><span>Coupon Applied</span><span>${order.couponCode}</span></div>` : ''}
        <div class="checkout-total-row"><span>Total</span><span>${CONFIG.CURRENCY_SYMBOL}${(order.total||0).toLocaleString()}</span></div>
        <p class="sub" style="font-size:.8rem;color:var(--charcoal-mid);margin:.8rem 0">We'll contact you at ${order.phone} to confirm delivery. Status updates will be sent via WhatsApp.</p>
        <button class="btn btn-pink btn-full" onclick="App.closeOrderConfirmation()">Continue Shopping</button>
      </div>`;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('show'));
  },

  closeOrderConfirmation() {
    document.getElementById('order-confirm-overlay')?.remove();
    App.launchMain();
  },

  _initScrollReveal() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  },

  _startSaleCountdown() {
    clearInterval(this.saleCountdownTimer);
    const tick = () => {
      const now = new Date();
      const end = new Date(now); end.setDate(now.getDate() + (7 - now.getDay())); end.setHours(23,59,59,999);
      let diff = Math.max(0, end - now);
      const d = Math.floor(diff/86400000); diff -= d*86400000;
      const h = Math.floor(diff/3600000);  diff -= h*3600000;
      const m = Math.floor(diff/60000);    diff -= m*60000;
      const s = Math.floor(diff/1000);
      const set = (id,v) => { const el = document.getElementById(id); if (el) el.textContent = String(v).padStart(2,'0'); };
      set('cd-d',d); set('cd-h',h); set('cd-m',m); set('cd-s',s);
    };
    tick();
    this.saleCountdownTimer = setInterval(tick, 1000);
  },

  _bindMisc() {
    const hamburger = document.getElementById('hamburger-btn');
    const mobileNav = document.getElementById('mobile-nav');
    hamburger?.addEventListener('click', () => { hamburger.classList.toggle('open'); mobileNav?.classList.toggle('show'); });

    document.getElementById('nav-search')?.addEventListener('input', e => Search.query(e.target.value));

    document.addEventListener('click', e => {
      if (!e.target.closest('.nav-search-wrap')) document.getElementById('search-dropdown')?.classList.remove('show');
      if (!e.target.closest('.mobile-nav') && !e.target.closest('.hamburger')) {
        mobileNav?.classList.remove('show');
        hamburger?.classList.remove('open');
      }
    });
  },
};

// ── EXPOSE GLOBALS (referenced via window.* in the inline Firebase boot script, and for robustness) ──
window.App = App;
window.Router = Router;
window.FDB = FDB;
window.DB = DB;
window.Auth = Auth;
window.Cart = Cart;
window.Products = Products;
window.CatUI = CatUI;
window.Hero = Hero;
window.Carousel = Carousel;
window.Search = Search;
window.Profile = Profile;
window.Admin = Admin;
window.Whatsapp = Whatsapp;
window.Checkout = Checkout;

// ── BOOTSTRAP ──────────────────────────────────────
App.init();


