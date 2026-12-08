"use strict";

const products = [
  { id: "original", name: "Pisang Goreng Original", description: "Klasik, renyah, dan selalu dirindukan.", price: 12000, category: "classic", badge: "BEST SELLER", image: "products/pisang%20goreng%20original/WhatsApp%20Image%202026-11-26%20at%2012.32.14.jpeg" },
  { id: "gula-aren", name: "Pisang Goreng Gula Aren", description: "Manis legit dengan sentuhan karamel.", price: 15000, category: "classic", badge: "BEST SELLER", image: "products/pisang%20goreng%20gula%20aren/WhatsApp%20Image%202026-11-26%20at%2012.32.13.jpeg" },
  { id: "wijen", name: "Pisang Goreng Wijen Hitam", description: "Wijen harum untuk kriuk yang berbeda.", price: 15000, category: "classic", badge: "BEST SELLER", image: "products/pisang%20goreng%20wijen/WhatsApp%20Image%202026-11-26%20at%2012.32.14%20(1).jpeg" },
  { id: "nugget", name: "Pisang Goreng Nugget", description: "Potongan pisang lembut berbalut renyah.", price: 16000, category: "classic", badge: "", image: "products/pisang%20goreng%20nuggets/WhatsApp%20Image%202026-11-26%20at%2012.32.14%20(2).jpeg" },
  { id: "molen", name: "Pisang Molen", description: "Pisang manis dalam balutan pastry gurih.", price: 14000, category: "classic", badge: "", image: "products/pisang%20molen/WhatsApp%20Image%202026-11-26%20at%2012.32.15.jpeg" },
  { id: "bakar", name: "Pisang Bakar", description: "Aroma panggang dengan rasa manis alami dari arang .", price: 16000, category: "classic", badge: "", image: "products/pisang%20bakar/https://github.com/tirtaririn5-max/Nana-Bites/blob/main/products/pisang%20bakar/WhatsApp%20Image%202026-12-08%20at%2013.58.17.jpeg" },
  { id: "cokelat-keju", name: "Pisang Goreng Cokelat Keju Lumer", description: "Cokelat dan keju lumer di setiap gigitan.", price: 25000, category: "topping", badge: "BEST SELLER", image: "products/pisang%20goreng%20cokelat%20keju%20lumer/WhatsApp%20Image%202026-11-27%20at%2021.09.49.jpeg" },
  { id: "tiramisu-almond", name: "Pisang Nugget Tiramisu Almond", description: "Lembutnya tiramisu dengan almond renyah.", price: 27000, category: "topping", badge: "BEST SELLER", image: "products/pisang%20nugget%20tiramissu%20almond/WhatsApp%20Image%202026-11-27%20at%2021.18.37.jpeg" },
  { id: "matcha", name: "Pisang Goreng Matcha Green Tea", description: "Matcha lembut dengan rasa teh yang khas.", price: 23000, category: "topping", badge: "", image: "products/pisang%20goreng%20matcha%20green%20tea/WhatsApp%20Image%202026-11-27%20at%2021.11.48.jpeg" },
  { id: "milo", name: "Pisang Goreng Milo Dinosaurus", description: "Taburan Milo melimpah, seru sampai suapan akhir.", price: 23000, category: "topping", badge: "", image: "products/pisang%20goreng%20milo%20dinosaurus/WhatsApp%20Image%202026-11-27%20at%2021.12.04.jpeg" },
  { id: "strawberry", name: "Pisang Goreng Strawberry", description: "Manis segar strawberry dalam balutan renyah.", price: 22000, category: "topping", badge: "", image: "products/pisang%20goreng%20strawberry/WhatsApp%20Image%202026-11-27%20at%2021.15.25.jpeg" },
  { id: "nugget-keju-cokelat", name: "Pisang Nugget Keju Cokelat", description: "Duo klasik keju dan cokelat yang lumer.", price: 25000, category: "topping", badge: "", image: "products/pisang%20nugget%20keju%20coklat/WhatsApp%20Image%202026-11-27%20at%2021.20.12.jpeg" },
  { id: "hazelnut", name: "Pisang Goreng Choco Crunchy Hazelnut", description: "Cokelat crunchy dan aroma hazelnut.", price: 27000, category: "topping", badge: "", image: "products/pisang%20goreng%20choco%20chruncy%20huzelnut/WhatsApp%20Image%202026-11-27%20at%2021.16.37.jpeg" }
];

const toppings = [
  { id: "cokelat", label: "Cokelat" },
  { id: "keju", label: "Keju" },
  { id: "tiramisu", label: "Tiramisu" },
  { id: "hazelnut", label: "Choco Hazelnut" },
  { id: "strawberry", label: "Strawberry" },
  { id: "gula-aren", label: "Gula Aren" }
];
const toppingPrice = 4000;
const storageKey = "nanaBitesCart";
let cart = loadCart();
let activeCategory = "all";
let reviewIndex = 0;
let reviewTimer;

const formatPrice = (amount) => new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
}).format(amount);

function loadCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter((item) =>
      item && products.some((product) => product.id === item.productId) &&
      Number.isInteger(item.quantity) && item.quantity > 0 &&
      Array.isArray(item.toppings) &&
      item.toppings.every((id) => toppings.some((topping) => topping.id === id)) &&
      (item.unitPrice === undefined || (Number.isFinite(item.unitPrice) && item.unitPrice >= 0))
    );
  } catch (error) {
    console.error("Keranjang tersimpan tidak dapat dibaca.", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(cart));
  } catch (error) {
    console.error("Keranjang tidak dapat disimpan.", error);
    showToast("Keranjang gagal disimpan di perangkat ini.");
  }
}

function productCard(product) {
  const badge = product.badge ? `<span class="product-badge">${product.badge}</span>` : "";
  const picker = `<fieldset class="topping-picker">
    <legend>Pilih topping · Rp4.000/pcs</legend>
    <div class="topping-options">${toppings.map((topping) => `<label><input class="topping-option-input" type="checkbox" value="${topping.id}"><span>${topping.label}</span></label>`).join("")}</div>
  </fieldset>`;
  return `<article class="product-card">
    <div class="product-photo"><img src="${product.image}" alt="${product.name}" loading="lazy">${badge}</div>
    <div class="product-details">
      <p class="product-category">${product.category === "classic" ? "Nana's Classic" : "Nana's Signature"}</p>
      <h3>${product.name}</h3>
      <p class="product-desc">${product.description}</p>
      ${picker}
      <div class="product-bottom"><span class="product-price">${formatPrice(product.price)}</span>
        <button class="add-button" type="button" data-add="${product.id}"><span>+</span> Tambah</button>
      </div>
    </div>
  </article>`;
}

function renderProducts() {
  const menuGrid = document.getElementById("product-grid");
  if (menuGrid) {
    const visibleProducts = activeCategory === "all" ? products : products.filter((product) => product.category === activeCategory);
    menuGrid.innerHTML = visibleProducts.map(productCard).join("");
  }
  const featuredGrid = document.getElementById("featured-products");
  if (featuredGrid) {
    featuredGrid.innerHTML = [products[6], products[1], products[7]].map(productCard).join("");
  }
  observeReveals();
}

function addToCart(productId, selectedToppings = [], unitPrice) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  const normalizedToppings = [...new Set(selectedToppings)].sort();
  const key = `${productId}:${normalizedToppings.join(",")}:${unitPrice === undefined ? "" : unitPrice}`;
  const existing = cart.find((item) => item.key === key);
  if (existing) existing.quantity += 1;
  else cart.push({ key, productId, toppings: normalizedToppings, quantity: 1, ...(unitPrice === undefined ? {} : { unitPrice }) });
  saveCart();
  renderCart();
  const count = document.getElementById("cart-count");
  count.classList.remove("bump");
  void count.offsetWidth;
  count.classList.add("bump");
  showToast(`${product.name} ditambahkan ke keranjang.`);
}

function updateQuantity(key, change) {
  const item = cart.find((entry) => entry.key === key);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter((entry) => entry.key !== key);
  saveCart();
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cart-items");
  if (!container) return;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cart-count").textContent = String(totalItems);
  const subtotal = cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return sum + ((item.unitPrice ?? product.price) + item.toppings.length * toppingPrice) * item.quantity;
  }, 0);
  document.getElementById("cart-subtotal").textContent = formatPrice(subtotal);
  document.getElementById("checkout-button").disabled = cart.length === 0;

  if (!cart.length) {
    container.innerHTML = `<div class="cart-empty"><span>♡</span><b>Keranjangmu masih kosong.</b><p>Yuk, pilih camilan yang bikin harimu lebih manis.</p></div>`;
    return;
  }
  container.innerHTML = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    const toppingNames = item.toppings.map((id) => toppings.find((topping) => topping.id === id).label);
    const linePrice = ((item.unitPrice ?? product.price) + item.toppings.length * toppingPrice) * item.quantity;
    return `<article class="cart-item">
      <img src="${product.image}" alt="" loading="lazy">
      <div><h3>${product.name}</h3><small>${toppingNames.length ? `Topping: ${toppingNames.join(", ")}` : "Tanpa topping tambahan"}</small>
        <span class="cart-item-price">${formatPrice(linePrice)}</span>
        <div class="quantity-control"><button type="button" data-quantity="-1" data-key="${item.key}" aria-label="Kurangi jumlah">−</button><span>${item.quantity}</span><button type="button" data-quantity="1" data-key="${item.key}" aria-label="Tambah jumlah">+</button></div>
      </div>
      <button class="remove-item" type="button" data-remove="${item.key}" aria-label="Hapus ${product.name}">×</button>
    </article>`;
  }).join("");
}

function openCart() {
  document.getElementById("cart-drawer").classList.add("open");
  document.getElementById("cart-drawer").setAttribute("aria-hidden", "false");
  document.getElementById("cart-backdrop").classList.add("open");
  document.body.classList.add("cart-open");
  document.getElementById("cart-close").focus();
}

function closeCart() {
  document.getElementById("cart-drawer").classList.remove("open");
  document.getElementById("cart-drawer").setAttribute("aria-hidden", "true");
  document.getElementById("cart-backdrop").classList.remove("open");
  document.body.classList.remove("cart-open");
}

function checkout() {
  if (!cart.length) return;
  const lines = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    const toppingNames = item.toppings.map((id) => toppings.find((topping) => topping.id === id).label);
    const unitPrice = (item.unitPrice ?? product.price) + item.toppings.length * toppingPrice;
    return `• ${product.name}${toppingNames.length ? ` (Topping: ${toppingNames.join(", ")})` : ""} x${item.quantity} — ${formatPrice(unitPrice * item.quantity)}`;
  });
  const total = cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return sum + ((item.unitPrice ?? product.price) + item.toppings.length * toppingPrice) * item.quantity;
  }, 0);
  const message = `Halo Nana Bites! Saya ingin memesan:\n\n${lines.join("\n")}\n\nSubtotal: ${formatPrice(total)}\n\nNama:\nAlamat pickup/pengantaran:`;
  window.open(`https://wa.me/62895328261747?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function navigateTo(page, updateHistory = true) {
  const validPage = document.querySelector(`[data-view="${page}"]`) ? page : "home";
  document.querySelectorAll(".page-view").forEach((view) => {
    view.classList.toggle("active", view.dataset.view === validPage);
  });
  document.querySelectorAll(".nav-link").forEach((link) => {
    const active = link.dataset.page === validPage;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (updateHistory && location.hash !== `#${validPage}`) history.pushState({ page: validPage }, "", `#${validPage}`);
  document.getElementById("main-nav").classList.remove("open");
  document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
  observeReveals();
}

let revealObserver;
function observeReveals() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".page-view.active .reveal").forEach((element) => element.classList.add("visible"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  document.querySelectorAll(".page-view.active .reveal:not(.visible)").forEach((element) => revealObserver.observe(element));
}

const reviews = [
  { name: "Alya Putri", location: "Pelanggan setia", text: "Pisang cokelat kejunya enak banget, masih hangat dan topping-nya generous. Bakal repeat order!" },
  { name: "Rizky Mahendra", location: "Pelanggan Nana Bites", text: "Original-nya sederhana tapi nagih. Renyah di luar, pisangnya lembut. Pas banget buat teman kopi sore." },
  { name: "Nadia Salsabila", location: "Pelanggan setia", text: "Pisangnya enak, keluarga besar bilang semuanya suka. Gula arennya wangi, dikemas rapi, dan datang masih hangat." },
  { name: "Noe hidayah", location: "Pelangan Setia", text: "Semua varian pisang Nana bites emang gapernah ngecewain, apalagi yang varian wijen hitam, beuyh mantap euyyy." }
];

function renderReviews() {
  const track = document.getElementById("review-track");
  track.innerHTML = reviews.map((review) => `<article class="review-card">
    <div class="review-stars" aria-label="5 dari 5 bintang">★★★★★</div>
    <blockquote>“${review.text}”</blockquote>
    <div class="review-person"><span class="review-avatar">${review.name.charAt(0)}</span><span><b>${review.name}</b><small>${review.location}</small></span></div>
  </article>`).join("");
  updateReview();
}

function updateReview() {
  const track = document.getElementById("review-track");
  if (track) track.style.transform = `translateX(-${reviewIndex * 100}%)`;
}

function changeReview(direction) {
  reviewIndex = (reviewIndex + direction + reviews.length) % reviews.length;
  updateReview();
  window.clearInterval(reviewTimer);
  reviewTimer = window.setInterval(() => changeReview(1), 6500);
}

document.addEventListener("click", (event) => {
  const pageLink = event.target.closest("[data-page]");
  if (pageLink) {
    event.preventDefault();
    navigateTo(pageLink.dataset.page);
    return;
  }
  const goLink = event.target.closest("[data-go]");
  if (goLink) {
    navigateTo(goLink.dataset.go);
    return;
  }
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    const card = addButton.closest(".product-card");
    const selectedToppings = [...card.querySelectorAll(".topping-option-input:checked")].map((input) => input.value);
    addToCart(addButton.dataset.add, selectedToppings);
    card.querySelectorAll(".topping-option-input").forEach((input) => { input.checked = false; });
    return;
  }
  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) {
    updateQuantity(quantityButton.dataset.key, Number(quantityButton.dataset.quantity));
    return;
  }
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    cart = cart.filter((item) => item.key !== removeButton.dataset.remove);
    saveCart();
    renderCart();
    return;
  }
  const menuTab = event.target.closest(".menu-tab");
  if (menuTab) {
    activeCategory = menuTab.dataset.category;
    document.querySelectorAll(".menu-tab").forEach((tab) => {
      const selected = tab === menuTab;
      tab.classList.toggle("active", selected);
      tab.setAttribute("aria-selected", String(selected));
    });
    renderProducts();
    return;
  }
  if (event.target.closest("#cart-trigger")) openCart();
  if (event.target.closest("#cart-close, #continue-shopping, #cart-backdrop")) closeCart();
  if (event.target.closest("#menu-cart-link")) openCart();
  if (event.target.closest("#checkout-button")) checkout();
  if (event.target.closest("#review-prev")) changeReview(-1);
  if (event.target.closest("#review-next")) changeReview(1);
  if (event.target.closest("#back-top")) {
    navigateTo("home");
  }
  if (event.target.closest("#promo-buy")) {
    const product = products.find((item) => item.id === "cokelat-keju");
    addToCart(product.id, [], 20000);
    openCart();
  }
  if (event.target.closest("#menu-toggle")) {
    const nav = document.getElementById("main-nav");
    const isOpen = nav.classList.toggle("open");
    const toggle = event.target.closest("#menu-toggle");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
  }
  if (event.target.closest(".article-read")) {
    const button = event.target.closest(".article-read");
    const extra = button.parentElement.querySelector(".article-extra");
    extra.hidden = !extra.hidden;
    button.setAttribute("aria-expanded", String(!extra.hidden));
    button.innerHTML = extra.hidden ? "Baca selengkapnya <span>↗</span>" : "Tutup artikel <span>↗</span>";
  }
});

window.addEventListener("popstate", () => navigateTo(location.hash.slice(1) || "home", false));
window.addEventListener("hashchange", () => {
  const page = location.hash.slice(1);
  if (page && document.querySelector(`[data-view="${page}"]`)) navigateTo(page, false);
});
window.addEventListener("scroll", () => {
  document.querySelector(".site-header").classList.toggle("scrolled", window.scrollY > 8);
}, { passive: true });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCart();
});

document.getElementById("current-year").textContent = String(new Date().getFullYear());
renderProducts();
renderCart();
renderReviews();
observeReveals();
reviewTimer = window.setInterval(() => changeReview(1), 6500);
const initialPage = location.hash.slice(1);
if (initialPage && document.querySelector(`[data-view="${initialPage}"]`)) navigateTo(initialPage, false);
window.addEventListener("load", () => {
  window.setTimeout(() => document.getElementById("page-loader").classList.add("is-hidden"), 450);
});
window.setTimeout(() => document.getElementById("page-loader").classList.add("is-hidden"), 3000);
