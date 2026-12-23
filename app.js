const STORAGE_KEYS = {
  cart: "aurelia_bridal_cart_v1",
  wishlist: "aurelia_bridal_wishlist_v1"
};

const state = {
  category: "All",
  query: "",
  priceRange: "all",
  minRating: 0,
  expressOnly: false,
  wishlistOnly: false,
  sort: "featured",
  cart: loadJSON(STORAGE_KEYS.cart, []),
  wishlist: loadJSON(STORAGE_KEYS.wishlist, []),
  activeProductId: null,
  selectedSize: null
};

const el = {
  searchForm: document.getElementById("searchForm"),
  searchInput: document.getElementById("searchInput"),
  categorySelect: document.getElementById("categorySelect"),
  subNavChips: document.querySelectorAll(".nav-chip"),
  sidebarCategories: document.getElementById("sidebarCategories"),
  primeOnlyCheck: document.getElementById("primeOnlyCheck"),
  wishlistOnlyCheck: document.getElementById("wishlistOnlyCheck"),
  sortSelect: document.getElementById("sortSelect"),
  productGrid: document.getElementById("productGrid"),
  resultsCount: document.getElementById("resultsCount"),
  emptyState: document.getElementById("emptyState"),
  clearFiltersBtn: document.getElementById("clearFiltersBtn"),
  emptyResetBtn: document.getElementById("emptyResetBtn"),
  heroGownsBtn: document.getElementById("heroGownsBtn"),
  logoLink: document.getElementById("logoLink"),
  backToTop: document.getElementById("backToTop"),

  wishlistBtn: document.getElementById("wishlistBtn"),
  wishlistCount: document.getElementById("wishlistCount"),
  cartBtn: document.getElementById("cartBtn"),
  cartCount: document.getElementById("cartCount"),

  productModal: document.getElementById("productModal"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  modalVisual: document.getElementById("modalVisual"),
  modalCategory: document.getElementById("modalCategory"),
  modalTitle: document.getElementById("modalTitle"),
  modalRating: document.getElementById("modalRating"),
  modalPrice: document.getElementById("modalPrice"),
  modalOldPrice: document.getElementById("modalOldPrice"),
  modalDiscount: document.getElementById("modalDiscount"),
  modalDesc: document.getElementById("modalDesc"),
  modalSizes: document.getElementById("modalSizes"),
  modalDelivery: document.getElementById("modalDelivery"),
  modalAddToCart: document.getElementById("modalAddToCart"),
  modalWishlistBtn: document.getElementById("modalWishlistBtn"),

  cartDrawer: document.getElementById("cartDrawer"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartItems: document.getElementById("cartItems"),
  cartItemTotal: document.getElementById("cartItemTotal"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  checkoutBtn: document.getElementById("checkoutBtn"),

  toast: document.getElementById("toast")
};

let toastTimer = null;

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

function formatPrice(amount) {
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2
  })}`;
}

function getDiscountPercent(product) {
  if (!product.oldPrice || product.oldPrice <= product.price) return 0;
  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5 ? 1 : 0;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(Math.max(0, 5 - full - half));
}

function showToast(message) {
  el.toast.textContent = message;
  el.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.add("hidden"), 2200);
}

function renderSidebarCategories() {
  el.sidebarCategories.innerHTML = CATEGORIES.map(
    (cat) => `
      <button type="button" class="cat-filter-btn ${state.category === cat ? "active" : ""}" data-cat="${cat}">
        ${cat === "All" ? "All Bridal Styles" : cat}
      </button>
    `
  ).join("");

  el.sidebarCategories.querySelectorAll(".cat-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => setCategory(btn.dataset.cat));
  });
}

function setCategory(cat) {
  state.category = cat;
  el.categorySelect.value = cat;
  el.subNavChips.forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.category === cat);
  });
  renderSidebarCategories();
  renderProducts();
}

function getFilteredProducts() {
  const q = state.query.trim().toLowerCase();
  const [minP, maxP] =
    state.priceRange === "all" ? [0, Infinity] : state.priceRange.split("-").map(Number);

  const list = BRIDAL_PRODUCTS.filter((p) => {
    if (state.category !== "All" && p.category !== state.category) return false;
    if (q && !`${p.title} ${p.category} ${p.description}`.toLowerCase().includes(q)) return false;
    if (p.price < minP || p.price > maxP) return false;
    if (p.rating < state.minRating) return false;
    if (state.expressOnly && !p.express) return false;
    if (state.wishlistOnly && !state.wishlist.includes(p.id)) return false;
    return true;
  });

  switch (state.sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      break;
    case "discount-desc":
      list.sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
      break;
    default:
      break;
  }

  return list;
}

function renderProducts() {
  const products = getFilteredProducts();
  el.resultsCount.textContent = `Showing ${products.length} bridal style${products.length === 1 ? "" : "s"}${
    state.category !== "All" ? ` in ${state.category}` : ""
  }`;

  if (products.length === 0) {
    el.productGrid.innerHTML = "";
    el.emptyState.classList.remove("hidden");
    return;
  }

  el.emptyState.classList.add("hidden");
  el.productGrid.innerHTML = products
    .map((p) => {
      const discount = getDiscountPercent(p);
      const isWished = state.wishlist.includes(p.id);
      return `
        <article class="product-card">
          <div class="product-visual" style="background:${p.gradient}" data-open="${p.id}">
            <span class="product-visual-badge">${p.badge}</span>
            <button
              class="wish-icon-btn"
              type="button"
              data-wish="${p.id}"
              aria-label="${isWished ? "Remove from wishlist" : "Add to wishlist"}"
            >${isWished ? "♥" : "♡"}</button>
            <div class="product-visual-icon">${p.icon}</div>
            <div class="product-visual-label">${p.category}</div>
          </div>
          <div class="product-body">
            <span class="product-cat">${p.category}</span>
            <h3 class="product-title" data-open="${p.id}">${p.title}</h3>
            <div class="rating-row">
              <span class="stars">${renderStars(p.rating)}</span>
              <span>${p.rating.toFixed(1)} (${p.reviews})</span>
            </div>
            <div class="price-row">
              <span class="price-current">${formatPrice(p.price)}</span>
              <span class="price-old">${formatPrice(p.oldPrice)}</span>
              <span class="discount-pill">-${discount}%</span>
            </div>
            ${p.express ? `<div class="express-tag">✓ Bridal Express Delivery</div>` : `<div class="express-tag" style="color:#665d61">Ships in 5–7 days</div>`}
            <div class="card-actions">
              <button class="btn-primary" type="button" data-add="${p.id}">Add to Cart</button>
              <button class="quick-view-btn" type="button" data-open="${p.id}">Details</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  el.productGrid.querySelectorAll("[data-open]").forEach((node) => {
    node.addEventListener("click", (e) => {
      if (e.target.closest("[data-wish]")) return;
      openProductModal(node.dataset.open);
    });
  });

  el.productGrid.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = BRIDAL_PRODUCTS.find((item) => item.id === btn.dataset.add);
      if (product) addToCart(product, product.sizes[0]);
    });
  });

  el.productGrid.querySelectorAll("[data-wish]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleWishlist(btn.dataset.wish);
    });
  });
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast("Removed from wishlist");
  } else {
    state.wishlist.push(productId);
    showToast("Saved to wishlist ♥");
  }
  saveJSON(STORAGE_KEYS.wishlist, state.wishlist);
  updateHeaderCounts();
  renderProducts();
  if (state.activeProductId === productId) updateModalWishlistButton(productId);
}

function updateModalWishlistButton(productId) {
  const wished = state.wishlist.includes(productId);
  el.modalWishlistBtn.textContent = wished ? "♥ Saved in Wishlist" : "♡ Save to Wishlist";
}

function openProductModal(productId) {
  const p = BRIDAL_PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  state.activeProductId = p.id;
  state.selectedSize = p.sizes[0];

  el.modalVisual.style.background = p.gradient;
  el.modalVisual.innerHTML = `<div class="big-icon">${p.icon}</div><strong>${p.badge}</strong><span>${p.category}</span>`;
  el.modalCategory.textContent = p.category;
  el.modalTitle.textContent = p.title;
  el.modalRating.innerHTML = `<span class="stars">${renderStars(p.rating)}</span> <span>${p.rating.toFixed(1)} (${p.reviews} bridal reviews)</span>`;
  el.modalPrice.textContent = formatPrice(p.price);
  el.modalOldPrice.textContent = formatPrice(p.oldPrice);
  el.modalDiscount.textContent = `-${getDiscountPercent(p)}%`;
  el.modalDesc.textContent = p.description;
  el.modalDelivery.textContent = p.express
    ? "✓ Free Bridal Express insured delivery & 30-day easy returns."
    : "Standard insured tailoring dispatch in 5–7 business days.";

  el.modalSizes.innerHTML = p.sizes
    .map(
      (size, idx) => `
      <button type="button" class="size-btn ${idx === 0 ? "active" : ""}" data-size="${size}">${size}</button>
    `
    )
    .join("");

  el.modalSizes.querySelectorAll(".size-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedSize = btn.dataset.size;
      el.modalSizes.querySelectorAll(".size-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  updateModalWishlistButton(p.id);
  el.productModal.classList.remove("hidden");
}

function closeProductModal() {
  el.productModal.classList.add("hidden");
  state.activeProductId = null;
}

function addToCart(product, size) {
  const existing = state.cart.find((item) => item.id === product.id && item.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: product.id, size, qty: 1 });
  }
  saveJSON(STORAGE_KEYS.cart, state.cart);
  updateHeaderCounts();
  renderCart();
  showToast(`Added "${product.title}" (${size}) to cart`);
}

function updateCartQty(id, size, delta) {
  const item = state.cart.find((i) => i.id === id && i.size === size);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => !(i.id === id && i.size === size));
  }
  saveJSON(STORAGE_KEYS.cart, state.cart);
  updateHeaderCounts();
  renderCart();
}

function updateHeaderCounts() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  el.cartCount.textContent = String(totalQty);
  el.wishlistCount.textContent = String(state.wishlist.length);
}

function renderCart() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  el.cartItemTotal.textContent = String(totalQty);

  if (state.cart.length === 0) {
    el.cartItems.innerHTML = `<p style="color:#665d61;text-align:center;margin-top:32px;">Your bridal bag is empty.</p>`;
    el.cartSubtotal.textContent = "$0.00";
    return;
  }

  let subtotal = 0;
  el.cartItems.innerHTML = state.cart
    .map((entry) => {
      const p = BRIDAL_PRODUCTS.find((prod) => prod.id === entry.id);
      if (!p) return "";
      const lineTotal = p.price * entry.qty;
      subtotal += lineTotal;
      return `
        <div class="cart-item">
          <div class="cart-thumb" style="background:${p.gradient}">${p.icon}</div>
          <div>
            <div class="cart-item-title">${p.title}</div>
            <div class="cart-item-meta">Size: ${entry.size} · ${formatPrice(p.price)}</div>
            <div class="qty-controls">
              <button class="qty-btn" type="button" data-dec="${p.id}" data-size="${entry.size}">−</button>
              <span>${entry.qty}</span>
              <button class="qty-btn" type="button" data-inc="${p.id}" data-size="${entry.size}">+</button>
              <button class="remove-btn" type="button" data-rem="${p.id}" data-size="${entry.size}">Remove</button>
            </div>
          </div>
          <strong>${formatPrice(lineTotal)}</strong>
        </div>
      `;
    })
    .join("");

  el.cartSubtotal.textContent = formatPrice(subtotal);

  el.cartItems.querySelectorAll("[data-dec]").forEach((btn) =>
    btn.addEventListener("click", () => updateCartQty(btn.dataset.dec, btn.dataset.size, -1))
  );
  el.cartItems.querySelectorAll("[data-inc]").forEach((btn) =>
    btn.addEventListener("click", () => updateCartQty(btn.dataset.inc, btn.dataset.size, 1))
  );
  el.cartItems.querySelectorAll("[data-rem]").forEach((btn) =>
    btn.addEventListener("click", () => updateCartQty(btn.dataset.rem, btn.dataset.size, -999))
  );
}

function resetFilters() {
  state.category = "All";
  state.query = "";
  state.priceRange = "all";
  state.minRating = 0;
  state.expressOnly = false;
  state.wishlistOnly = false;
  state.sort = "featured";

  el.searchInput.value = "";
  el.categorySelect.value = "All";
  el.sortSelect.value = "featured";
  el.primeOnlyCheck.checked = false;
  el.wishlistOnlyCheck.checked = false;
  document.querySelector('input[name="price"][value="all"]').checked = true;
  document.querySelector('input[name="rating"][value="0"]').checked = true;

  setCategory("All");
}

function bindEvents() {
  el.searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.query = el.searchInput.value;
    setCategory(el.categorySelect.value);
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });

  el.searchInput.addEventListener("input", () => {
    state.query = el.searchInput.value;
    renderProducts();
  });

  el.categorySelect.addEventListener("change", () => setCategory(el.categorySelect.value));

  el.subNavChips.forEach((chip) =>
    chip.addEventListener("click", () => {
      setCategory(chip.dataset.category);
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    })
  );

  document.querySelectorAll('input[name="price"]').forEach((radio) =>
    radio.addEventListener("change", () => {
      state.priceRange = radio.value;
      renderProducts();
    })
  );

  document.querySelectorAll('input[name="rating"]').forEach((radio) =>
    radio.addEventListener("change", () => {
      state.minRating = Number(radio.value);
      renderProducts();
    })
  );

  el.primeOnlyCheck.addEventListener("change", () => {
    state.expressOnly = el.primeOnlyCheck.checked;
    renderProducts();
  });

  el.wishlistOnlyCheck.addEventListener("change", () => {
    state.wishlistOnly = el.wishlistOnlyCheck.checked;
    renderProducts();
  });

  el.sortSelect.addEventListener("change", () => {
    state.sort = el.sortSelect.value;
    renderProducts();
  });

  el.clearFiltersBtn.addEventListener("click", resetFilters);
  el.emptyResetBtn.addEventListener("click", resetFilters);

  el.heroGownsBtn.addEventListener("click", () => {
    setCategory("Wedding Gowns");
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });

  el.logoLink.addEventListener("click", (e) => {
    e.preventDefault();
    resetFilters();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  el.backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  el.wishlistBtn.addEventListener("click", () => {
    state.wishlistOnly = !state.wishlistOnly;
    el.wishlistOnlyCheck.checked = state.wishlistOnly;
    renderProducts();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });

  el.cartBtn.addEventListener("click", () => el.cartDrawer.classList.remove("hidden"));
  el.closeCartBtn.addEventListener("click", () => el.cartDrawer.classList.add("hidden"));
  el.cartDrawer.addEventListener("click", (e) => {
    if (e.target === el.cartDrawer) el.cartDrawer.classList.add("hidden");
  });

  el.closeModalBtn.addEventListener("click", closeProductModal);
  el.productModal.addEventListener("click", (e) => {
    if (e.target === el.productModal) closeProductModal();
  });

  el.modalAddToCart.addEventListener("click", () => {
    const product = BRIDAL_PRODUCTS.find((p) => p.id === state.activeProductId);
    if (product) {
      addToCart(product, state.selectedSize || product.sizes[0]);
      closeProductModal();
    }
  });

  el.modalWishlistBtn.addEventListener("click", () => {
    if (state.activeProductId) toggleWishlist(state.activeProductId);
  });

  el.checkoutBtn.addEventListener("click", () => {
    if (state.cart.length === 0) {
      showToast("Your cart is empty.");
      return;
    }
    showToast("Checkout demo complete — thank you for shopping Aurelia Bridal!");
    state.cart = [];
    saveJSON(STORAGE_KEYS.cart, state.cart);
    updateHeaderCounts();
    renderCart();
    el.cartDrawer.classList.add("hidden");
  });
}

renderSidebarCategories();
updateHeaderCounts();
renderProducts();
renderCart();
bindEvents();
