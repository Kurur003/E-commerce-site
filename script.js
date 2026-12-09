/* ===== ARVO — shop logic ===== */
const U = id => `https://images.unsplash.com/${id}?w=800&auto=format&fit=crop`;

const products = [
  { id:1, name:"Cartoon Astronaut T-Shirt", brand:"Adidas",  cat:"tshirt", price:78, was:96,  rating:4.8, reviews:124, badge:"sale", img:U("photo-1521572163474-6864f9cf17ab"),
    desc:"A playful space-print tee in soft combed cotton. Relaxed through the body with a ribbed crew neck that keeps its shape wash after wash." },
  { id:2, name:"Classic Summer Shirt",      brand:"Polo",    cat:"shirt",  price:65, was:null, rating:4.6, reviews:89,  badge:"",     img:U("photo-1603252109303-2751441dd157"),
    desc:"Lightweight, breathable and effortlessly sharp. Wear it buttoned up for dinner or open over a tee for the weekend." },
  { id:3, name:"Casual Fit Shirt",          brand:"Zara",    cat:"shirt",  price:85, was:null, rating:4.5, reviews:61,  badge:"new",  img:U("photo-1598033129183-c4f50c736f10"),
    desc:"A clean, modern cut with a soft collar and curved hem. Easy to dress up, easier to live in." },
  { id:4, name:"Printed Summer T-Shirt",    brand:"Nike",    cat:"tshirt", price:55, was:68,  rating:4.7, reviews:203, badge:"sale", img:U("photo-1503341504253-dff4815485f1"),
    desc:"Moisture-wicking fabric with a bold seasonal print. Made to move, built for long warm days." },
  { id:5, name:"Modern Casual Shirt",       brand:"H&M",     cat:"shirt",  price:72, was:null, rating:4.4, reviews:47,  badge:"new",  img:U("photo-1596755094514-f87e34085b2c"),
    desc:"Structured yet soft, with a slim silhouette and subtle texture that photographs beautifully." },
  { id:6, name:"Everyday Cotton Tee",       brand:"Uniqlo",  cat:"tshirt", price:48, was:null, rating:4.9, reviews:312, badge:"",     img:U("photo-1523381210434-271e8be1f52b"),
    desc:"The tee you'll reach for every morning. Heavyweight cotton, pre-washed, and endlessly versatile." },
  { id:7, name:"Minimal White Shirt",       brand:"Basics",  cat:"shirt",  price:69, was:79,  rating:4.6, reviews:95,  badge:"sale", img:U("photo-1602810318383-e386cc2a3ccf"),
    desc:"A crisp white essential with a clean placket and mother-of-pearl style buttons. Instantly elevates any outfit." },
  { id:8, name:"Relaxed Fit T-Shirt",       brand:"ARVO",    cat:"tshirt", price:59, was:null, rating:4.8, reviews:150, badge:"new",  img:U("photo-1576566588028-4147f3842f27"),
    desc:"Our signature relaxed tee: drop shoulders, a roomy fit and a buttery-soft hand feel." }
];
const SIZES = ["S","M","L","XL","XXL"];
const FREE_SHIP = 100, SHIP_FEE = 6, COUPONS = { ARVO10: 0.10 };

const $  = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const money = n => "$" + Number(n).toFixed(2);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId = id => products.find(p => p.id === Number(id));
const FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500'><rect width='100%' height='100%' fill='#e6efe9'/><text x='50%' y='50%' text-anchor='middle' font-family='sans-serif' font-size='28' fill='#0b6b63'>ARVO</text></svg>`);
document.addEventListener("error", e => {
  if (e.target.tagName === "IMG" && e.target.src !== FALLBACK) e.target.src = FALLBACK;
}, true);

/* ---------- storage (safe) ---------- */
const store = {
  get(k, d){ try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
};
function getCart(){
  // migrate older carts (no size) and drop anything unknown
  return store.get("arvoCart", []).filter(x => byId(x.id)).map(x => ({ id:x.id, size:x.size || "M", qty:Math.max(1, Number(x.qty)||1) }));
}
function saveCart(c){ store.set("arvoCart", c); updateCount(); }
const cartCount = () => getCart().reduce((s,x) => s + x.qty, 0);

function updateCount(bump){
  const el = $("#cart-count"); if (!el) return;
  el.textContent = cartCount();
  if (bump){ el.classList.add("bump"); setTimeout(()=>el.classList.remove("bump"), 250); }
}

/* ---------- toast ---------- */
let toastTimer;
function toast(msg){
  const el = $("#toast"); if (!el) return;
  el.textContent = msg; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>el.classList.remove("show"), 2200);
}

/* ---------- cart ops ---------- */
function addToCart(id, qty = 1, size = "M"){
  const cart = getCart();
  const it = cart.find(x => x.id === id && x.size === size);
  if (it) it.qty += qty; else cart.push({ id, size, qty });
  saveCart(cart); updateCount(true);
  toast(`Added to cart · ${byId(id).name}${size ? " ("+size+")" : ""}`);
}

/* ---------- product cards ---------- */
const stars = r => "★★★★★".slice(0, Math.round(r)) + "☆☆☆☆☆".slice(0, 5 - Math.round(r));
function productCard(p){
  return `
  <article class="product">
    <a class="thumb" href="sproduct.html?id=${p.id}" aria-label="View ${esc(p.name)}">
      ${p.badge ? `<span class="badge ${p.badge}">${p.badge === "sale" ? "-" + Math.round((1 - p.price/p.was)*100) + "%" : "NEW"}</span>` : ""}
      <img src="${p.img}" alt="${esc(p.name)}" loading="lazy">
    </a>
    <div class="product-info">
      <small>${esc(p.brand)}</small>
      <h3><a href="sproduct.html?id=${p.id}">${esc(p.name)}</a></h3>
      <div class="stars" aria-label="Rated ${p.rating} out of 5">${stars(p.rating)} <i>(${p.reviews})</i></div>
      <div class="price-row"><span class="price">${money(p.price)}</span>${p.was ? `<span class="price-old">${money(p.was)}</span>` : ""}</div>
    </div>
    <button class="add-cart" aria-label="Quick add ${esc(p.name)} to cart" data-add="${p.id}">+</button>
  </article>`;
}
function renderProducts(id, items){
  const el = document.getElementById(id);
  if (el) el.innerHTML = items.map(productCard).join("");
}
renderProducts("featured-products", products.slice(0,4));
renderProducts("new-products", products.slice(4));

/* ---------- shop page: search / filter / sort ---------- */
(function shop(){
  const grid = $("#all-products"); if (!grid) return;
  const q = $("#search"), sort = $("#sort"), chips = $$(".chip[data-cat]"), count = $("#result-count");
  const params = new URLSearchParams(location.search);
  let state = { q: params.get("q") || "", cat: params.get("cat") || "all", sort: params.get("sort") || "featured" };
  if (!["all","tshirt","shirt"].includes(state.cat)) state.cat = "all";

  const sorters = {
    featured: () => 0,
    "price-asc": (a,b) => a.price - b.price,
    "price-desc": (a,b) => b.price - a.price,
    rating: (a,b) => b.rating - a.rating,
    name: (a,b) => a.name.localeCompare(b.name)
  };
  function draw(){
    const term = state.q.trim().toLowerCase();
    const list = products
      .filter(p => state.cat === "all" || p.cat === state.cat)
      .filter(p => !term || (p.name + " " + p.brand).toLowerCase().includes(term))
      .sort(sorters[state.sort] || sorters.featured);
    grid.innerHTML = list.length ? list.map(productCard).join("") :
      `<div class="empty"><h3>No products found</h3><p>Try a different search or <a href="shop.html" style="color:var(--brand);font-weight:700">clear filters</a>.</p></div>`;
    count.textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
    chips.forEach(c => { const on = c.dataset.cat === state.cat; c.classList.toggle("on", on); c.setAttribute("aria-pressed", on); });
    const p = new URLSearchParams();
    if (state.q) p.set("q", state.q); if (state.cat !== "all") p.set("cat", state.cat); if (state.sort !== "featured") p.set("sort", state.sort);
    history.replaceState(null, "", p.toString() ? "?" + p : location.pathname);
  }
  q.value = state.q; sort.value = state.sort;
  q.addEventListener("input", () => { state.q = q.value; draw(); });
  sort.addEventListener("change", () => { state.sort = sort.value; draw(); });
  chips.forEach(c => c.addEventListener("click", () => { state.cat = c.dataset.cat; draw(); }));
  draw();
})();

/* ---------- product detail page ---------- */
(function detail(){
  const nameEl = $("#detail-name"); if (!nameEl) return;
  const p = byId(new URLSearchParams(location.search).get("id")) || products[0];
  document.title = `Arvo | ${p.name}`;
  $("#detail-img").src = p.img; $("#detail-img").alt = p.name;
  nameEl.textContent = p.name;
  $("#detail-brand").textContent = p.brand;
  $("#detail-crumb").textContent = p.name;
  $("#detail-cat").textContent = p.cat === "shirt" ? "Shirts" : "T-Shirts";
  $("#detail-cat").href = "shop.html?cat=" + p.cat;
  $("#detail-price").textContent = money(p.price);
  $("#detail-was").textContent = p.was ? money(p.was) : "";
  $("#detail-stars").innerHTML = `${stars(p.rating)} <i>${p.rating} · ${p.reviews} reviews</i>`;
  $("#detail-desc").textContent = p.desc;

  const wrap = $("#sizes"); let size = "";
  wrap.innerHTML = SIZES.map(s => `<button type="button" class="size" data-size="${s}" aria-pressed="false">${s}</button>`).join("");
  wrap.addEventListener("click", e => {
    const b = e.target.closest(".size"); if (!b) return;
    size = b.dataset.size; wrap.classList.remove("err"); $("#size-err").textContent = "";
    $$(".size", wrap).forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
  });

  const qty = $("#detail-qty");
  const clamp = () => (qty.value = Math.min(20, Math.max(1, parseInt(qty.value) || 1)));
  $("#qty-minus").addEventListener("click", () => { qty.value = (parseInt(qty.value)||1) - 1; clamp(); });
  $("#qty-plus").addEventListener("click", () => { qty.value = (parseInt(qty.value)||1) + 1; clamp(); });
  qty.addEventListener("change", clamp);

  $("#detail-add").addEventListener("click", () => {
    if (!size){ wrap.classList.remove("err"); void wrap.offsetWidth; wrap.classList.add("err"); $("#size-err").textContent = "Please choose a size."; return; }
    clamp(); addToCart(p.id, Number(qty.value), size);
  });

  renderProducts("featured-products", products.filter(x => x.id !== p.id).slice(0, 4));
})();

/* ---------- cart page ---------- */
function totals(){
  const cart = getCart();
  const sub = cart.reduce((s,x) => s + byId(x.id).price * x.qty, 0);
  const code = store.get("arvoCoupon", "");
  const rate = COUPONS[code] || 0;
  const disc = +(sub * rate).toFixed(2);
  const after = sub - disc;
  const ship = cart.length === 0 ? 0 : (after >= FREE_SHIP ? 0 : SHIP_FEE);
  return { cart, sub, code: rate ? code : "", rate, disc, ship, total: after + ship, after };
}
function renderCart(){
  const list = $("#cart-items"); if (!list) return;
  const t = totals();
  list.innerHTML = t.cart.length ? t.cart.map(x => {
    const p = byId(x.id);
    return `
    <div class="cart-item">
      <a href="sproduct.html?id=${p.id}"><img src="${p.img}" alt="${esc(p.name)}"></a>
      <div>
        <h3><a href="sproduct.html?id=${p.id}">${esc(p.name)}</a></h3>
        <div class="sub">${esc(p.brand)} · Size ${esc(x.size)} · ${money(p.price)} each</div>
        <div class="stepper">
          <button type="button" aria-label="Decrease quantity" data-dec="${p.id}|${x.size}">−</button>
          <input type="number" min="1" max="20" value="${x.qty}" aria-label="Quantity" data-qty="${p.id}|${x.size}">
          <button type="button" aria-label="Increase quantity" data-inc="${p.id}|${x.size}">+</button>
        </div>
        <br><button class="remove" data-remove="${p.id}|${x.size}">Remove</button>
      </div>
      <div class="line">${money(p.price * x.qty)}</div>
    </div>`;
  }).join("") : `<div class="cart-empty"><h3>Your cart is empty</h3><p>Looks like you haven't added anything yet.</p><br><a class="btn" href="shop.html">Start shopping</a></div>`;

  $("#subtotal").textContent = money(t.sub);
  $("#shipping").textContent = t.ship ? money(t.ship) : "Free";
  $("#total").textContent = money(t.total);
  const dr = $("#discount-row"); dr.hidden = !t.disc;
  $("#discount").textContent = "−" + money(t.disc);
  $("#coupon-label").textContent = t.code ? `Discount (${t.code})` : "Discount";
  const left = FREE_SHIP - t.after;
  $("#ship-text").textContent = !t.cart.length ? `Free shipping on orders over ${money(FREE_SHIP)}`
    : left > 0 ? `Add ${money(left)} more for free shipping` : "You've unlocked free shipping";
  $("#ship-fill").style.width = (!t.cart.length ? 0 : Math.min(100, t.after / FREE_SHIP * 100)) + "%";
  $("#checkout").disabled = !t.cart.length;
  if (t.code) $("#coupon-code").value = t.code;
}
function changeLine(key, fn){
  const [id, size] = key.split("|");
  let cart = getCart();
  const it = cart.find(x => x.id === Number(id) && x.size === size);
  if (it) fn(it);
  cart = cart.filter(x => x.qty > 0);
  saveCart(cart); renderCart();
}
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add){ addToCart(Number(add.dataset.add), 1, "M"); return; }
  const rm = e.target.closest("[data-remove]");
  if (rm){ changeLine(rm.dataset.remove, it => it.qty = 0); toast("Item removed"); return; }
  const inc = e.target.closest("[data-inc]");
  if (inc) changeLine(inc.dataset.inc, it => it.qty = Math.min(20, it.qty + 1));
  const dec = e.target.closest("[data-dec]");
  if (dec) changeLine(dec.dataset.dec, it => it.qty = Math.max(1, it.qty - 1));
});
document.addEventListener("change", e => {
  const q = e.target.closest("[data-qty]");
  if (q) changeLine(q.dataset.qty, it => it.qty = Math.min(20, Math.max(1, parseInt(q.value) || 1)));
});

/* coupon */
(function coupon(){
  const btn = $("#apply-coupon"); if (!btn) return;
  const msg = $("#coupon-message"), input = $("#coupon-code");
  const apply = () => {
    const code = input.value.trim().toUpperCase();
    if (!code){ msg.className = "coupon-msg bad"; msg.textContent = "Enter a coupon code."; return; }
    if (COUPONS[code]){ store.set("arvoCoupon", code); msg.className = "coupon-msg ok"; msg.textContent = `Coupon applied — ${COUPONS[code]*100}% off!`; }
    else { store.set("arvoCoupon", ""); msg.className = "coupon-msg bad"; msg.textContent = "That code isn't valid. Try ARVO10."; }
    renderCart();
  };
  btn.addEventListener("click", apply);
  input.addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); apply(); } });
})();

/* checkout (demo) */
(function checkout(){
  const btn = $("#checkout"), modal = $("#checkout-modal"); if (!btn || !modal) return;
  const open = () => { modal.classList.add("show"); $("input", modal).focus(); };
  const close = () => modal.classList.remove("show");
  btn.addEventListener("click", open);
  $$("[data-close-modal]", modal).forEach(b => b.addEventListener("click", close));
  modal.addEventListener("click", e => { if (e.target === modal) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  $("#checkout-form").addEventListener("submit", e => {
    e.preventDefault();
    const t = totals(), name = $("#co-name").value.trim().split(" ")[0] || "there";
    const order = "ARVO-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    $("#co-form-view").hidden = true; $("#co-done-view").hidden = false;
    $("#co-done-text").textContent = `Thanks ${name}! Order ${order} for ${money(t.total)} is confirmed. (Demo — no payment was taken.)`;
    store.set("arvoCart", []); store.set("arvoCoupon", ""); updateCount(); renderCart();
  });
})();

/* ---------- forms ---------- */
const mailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
(function contact(){
  const f = $("#contact-form"); if (!f) return;
  f.addEventListener("submit", e => {
    e.preventDefault();
    const m = $("#form-message"), email = $("#c-email").value.trim();
    if (!mailOk(email)){ m.className = "form-msg bad"; m.textContent = "Please enter a valid email address."; return; }
    const msgs = store.get("arvoMessages", []);
    msgs.push({ name:$("#c-name").value, email, subject:$("#c-subject").value, message:$("#c-message").value, at:new Date().toISOString() });
    store.set("arvoMessages", msgs);
    m.className = "form-msg ok"; m.textContent = "Thanks! Your message has been sent (demo — saved locally).";
    f.reset();
  });
})();
(function newsletter(){
  const f = $("#newsletter-form"); if (!f) return;
  f.addEventListener("submit", e => {
    e.preventDefault();
    const v = $("#nl-email").value.trim(), m = $("#nl-msg");
    if (!mailOk(v)){ m.style.color = "#d6402b"; m.textContent = "Please enter a valid email."; return; }
    m.style.color = "var(--brand)"; m.textContent = "You're in! Check your inbox for 10% off (code ARVO10)."; f.reset();
  });
})();

/* ---------- mobile nav ---------- */
(function nav(){
  const navEl = $("#navbar"), ov = $("#overlay"), tg = $("#menu-toggle"); if (!navEl) return;
  const set = open => {
    navEl.classList.toggle("open", open); ov.classList.toggle("show", open);
    tg.setAttribute("aria-expanded", open); document.body.style.overflow = open ? "hidden" : "";
  };
  tg.addEventListener("click", () => set(true));
  $("#close-menu").addEventListener("click", () => set(false));
  ov.addEventListener("click", () => set(false));
  $$("a", navEl).forEach(a => a.addEventListener("click", () => set(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
})();

/* ---------- scroll reveal ---------- */
(function reveal(){
  const els = $$(".reveal"); if (!els.length) return;
  if (!("IntersectionObserver" in window)){ els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold:.12 });
  els.forEach(e => io.observe(e));
})();

renderCart();
updateCount();
