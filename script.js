const WHATSAPP_NUMBER = "923236105179";
const DELIVERY_FEE = 200;
const CART_STORAGE_KEY = "alhamra_fashions_cart_v1";

const PRODUCTS = [
  {
    id: 1,
    name: "Jacket 1",
    images: ["1.jpeg", "2.jpeg", "3.jpeg"],
    ageSize: "Suitable for 10-Year-Old Children",
    price: 1200,
    description: "Stylish kids jacket designed for 10-year-old children with comfortable fit and everyday warmth."
  },
  {
    id: 2,
    name: "Jacket 2",
    images: ["4.jpeg", "5.jpeg", "6.jpeg"],
    ageSize: "Suitable for 8-Year-Old Children",
    price: 1000,
    description: "Comfortable jacket tailored for 8-year-old children with neat finishing and easy wear."
  },
  {
    id: 3,
    name: "Jacket 3",
    images: ["7.jpeg", "8.jpeg", "9.jpeg"],
    ageSize: "Suitable for 10-Year-Old Children",
    price: 1400,
    description: "Premium jacket crafted for 10-year-old children with smart styling and cozy lining."
  },
  {
    id: 4,
    name: "Jacket 4",
    images: ["10.jpeg", "11.jpeg", "12.jpeg"],
    ageSize: "Suitable for 8-Year-Old Children",
    price: 800,
    description: "Lightweight yet warm jacket made for 8-year-old children for daily outings."
  },
  {
    id: 5,
    name: "Jacket 5",
    images: ["13.jpeg", "14.jpeg", "15.jpeg"],
    ageSize: "Suitable for 8-Year-Old Children",
    price: 1000,
    description: "Versatile jacket for 8-year-old children combining clean structure and comfort."
  },
  {
    id: 6,
    name: "Jacket 6",
    images: ["16.jpeg", "17.jpeg", "18.jpeg"],
    ageSize: "Suitable for 2–3-Year-Old Babies",
    price: 800,
    description: "Soft, gentle baby jacket designed specifically for 2–3-year-old toddlers."
  },
  {
    id: 7,
    name: "Jacket 7",
    images: ["19.jpeg", "20.jpeg", "21.jpeg"],
    ageSize: "Suitable for 7-Year-Old Children",
    price: 700,
    description: "Everyday jacket sized for 7-year-old children with comfortable movement."
  },
  {
    id: 8,
    name: "Jacket 8",
    images: ["22.jpeg", "23.jpeg", "24.jpeg"],
    ageSize: "Suitable for 10-Year-Old Children",
    price: 1500,
    description: "Signature jacket for 10-year-old children offering structured warmth and polish."
  },
  {
    id: 9,
    name: "Jacket 9",
    images: ["25.jpeg", "26.jpeg", "27.jpeg"],
    ageSize: "Suitable for 7–8-Month-Old Babies",
    price: 600,
    description: "Cozy infant jacket tailored for 7–8-month-old babies with soft comfort."
  },
  {
    id: 10,
    name: "Jacket 10",
    images: ["28.jpeg", "29.jpeg", "30.jpeg"],
    ageSize: "Suitable for 10-Year-Old Children",
    price: 1200,
    description: "Modern jacket for 10-year-old children built for cool weather and active days."
  }
];

function getProductTotal(price) {
  return price + DELIVERY_FEE;
}

// Return a shareable URL for a product photo after the website is hosted.
function getProductImageUrl(imagePath) {
  return new URL(imagePath, window.location.href).href;
}

function getCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  updateCartCounter();
}

function updateCartCounter() {
  const badge = document.getElementById("cartCounter");
  if (!badge) return;
  const totalQty = getCart().reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = String(totalQty);
}

function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === Number(productId));
  if (!product) return;

  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += Number(qty);
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      image: product.images[0],
      allImages: product.images,
      ageSize: product.ageSize,
      price: product.price,
      quantity: Number(qty)
    });
  }
  saveCart(cart);
}

function updateCartQty(productId, delta) {
  const cart = getCart();
  const index = cart.findIndex((item) => item.id === Number(productId));
  if (index === -1) return;

  const nextQty = cart[index].quantity + delta;
  if (nextQty <= 0) {
    cart.splice(index, 1);
  } else {
    cart[index].quantity = nextQty;
  }
  saveCart(cart);
  renderCartPage();
}

function removeFromCart(productId) {
  const nextCart = getCart().filter((item) => item.id !== Number(productId));
  saveCart(nextCart);
  renderCartPage();
}

function buildQuickWhatsAppUrl(product, qty = 1) {
  const subtotal = product.price * qty;
  const total = subtotal + DELIVERY_FEE;
  const photoLinks = product.images
    .map((imagePath, index) => `Photo ${index + 1}: ${getProductImageUrl(imagePath)}`)
    .join("\n");
  const text = [
    "🔔 ORDER ENQUIRY - AL-HAMRA FASHIONS 🔔",
    "👤 Name: ",
    "📞 Phone: ",
    "💬 WhatsApp: ",
    "🏠 Complete Address: ",
    "🏙️ City: ",
    `🧥 Product: ${product.name}`,
    photoLinks,
    `👶 Age/Size: ${product.ageSize}`,
    `🔢 Quantity: ${qty}`,
    `💰 Price: Rs ${subtotal} + Rs ${DELIVERY_FEE} Delivery = Total Rs ${total}`,
    "💵 Payment: Cash on Delivery (COD)",
    "📝 Notes: "
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function createProductCard(product) {
  const unitTotal = getProductTotal(product.price);
  const card = document.createElement("article");
  card.className = "product-card";

  const thumbsHtml = product.images
    .map(
      (imgName, idx) =>
        `<img src="${imgName}" alt="${product.name} view ${idx + 1}" class="card-thumb ${idx === 0 ? "active" : ""}" data-img="${imgName}" />`
    )
    .join("");

  card.innerHTML = `
    <div>
      <a href="product.html?id=${product.id}" class="card-main-img-wrap">
        <img src="${product.images[0]}" alt="${product.name}" class="card-main-img" />
      </a>
      <div class="card-thumbs">${thumbsHtml}</div>
    </div>
    <div class="card-body">
      <h3 class="card-title"><a href="product.html?id=${product.id}">${product.name}</a></h3>
      <span class="age-badge">${product.ageSize}</span>
      <div class="price-box">
        <div>Price: <strong>Rs ${product.price}</strong></div>
        <div>Delivery: <strong>Rs ${DELIVERY_FEE}</strong></div>
        <div class="total-line">Total: Rs ${unitTotal}</div>
      </div>
      <div class="card-actions">
        <div class="card-row-btns">
          <a href="product.html?id=${product.id}" class="btn btn-outline btn-sm">View Details</a>
          <button type="button" class="btn btn-dark btn-sm add-cart-btn" data-id="${product.id}">Add to Cart</button>
        </div>
        <a href="${buildQuickWhatsAppUrl(product, 1)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">Order on WhatsApp</a>
      </div>
    </div>
  `;

  const mainImg = card.querySelector(".card-main-img");
  const thumbs = card.querySelectorAll(".card-thumb");
  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      mainImg.src = thumb.dataset.img;
      thumbs.forEach((t) => t.classList.remove("active"));
      thumb.classList.add("active");
    });
  });

  const addBtn = card.querySelector(".add-cart-btn");
  addBtn.addEventListener("click", () => {
    addToCart(product.id, 1);
    const original = addBtn.textContent;
    addBtn.textContent = "Added!";
    setTimeout(() => {
      addBtn.textContent = original;
    }, 900);
  });

  return card;
}

function initHeaderAndFooter() {
  const yearSpan = document.getElementById("yearSpan");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  updateCartCounter();

  const hamburger = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const headerSearchForm = document.getElementById("headerSearchForm");
  const headerSearchInput = document.getElementById("headerSearchInput");
  if (headerSearchForm && headerSearchInput) {
    headerSearchForm.addEventListener("submit", (e) => {
      const q = headerSearchInput.value.trim();
      const isShop = document.body.dataset.page === "shop";
      if (isShop) {
        e.preventDefault();
        const shopSearch = document.getElementById("shopSearchInput");
        if (shopSearch) {
          shopSearch.value = q;
          renderShopGrid();
        }
      }
    });
  }
}

function initHomePage() {
  const featuredGrid = document.getElementById("featuredProductsGrid");
  if (!featuredGrid) return;
  featuredGrid.innerHTML = "";
  PRODUCTS.slice(0, 4).forEach((product) => {
    featuredGrid.appendChild(createProductCard(product));
  });
}

function renderShopGrid() {
  const grid = document.getElementById("shopProductsGrid");
  const countEl = document.getElementById("resultsCount");
  if (!grid) return;

  const query = (document.getElementById("shopSearchInput")?.value || "").trim().toLowerCase();
  const ageFilter = document.getElementById("ageFilterSelect")?.value || "ALL";
  const sortMode = document.getElementById("sortSelect")?.value || "default";

  let list = PRODUCTS.filter((p) => {
    const matchesQuery =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.ageSize.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query);
    const matchesAge = ageFilter === "ALL" || p.ageSize === ageFilter;
    return matchesQuery && matchesAge;
  });

  if (sortMode === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (sortMode === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  }

  grid.innerHTML = "";
  if (countEl) {
    countEl.textContent = `Showing ${list.length} of ${PRODUCTS.length} jackets`;
  }

  if (list.length === 0) {
    grid.innerHTML = `<div class="empty-state"><p>No jackets match your current filter.</p></div>`;
    return;
  }

  list.forEach((p) => grid.appendChild(createProductCard(p)));
}

function initShopPage() {
  if (document.body.dataset.page !== "shop") return;

  const params = new URLSearchParams(window.location.search);
  const initialQ = params.get("q");
  const searchInput = document.getElementById("shopSearchInput");
  const headerSearch = document.getElementById("headerSearchInput");
  if (initialQ && searchInput) {
    searchInput.value = initialQ;
    if (headerSearch) headerSearch.value = initialQ;
  }

  searchInput?.addEventListener("input", renderShopGrid);
  document.getElementById("ageFilterSelect")?.addEventListener("change", renderShopGrid);
  document.getElementById("sortSelect")?.addEventListener("change", renderShopGrid);
  document.getElementById("resetFiltersBtn")?.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    if (headerSearch) headerSearch.value = "";
    const ageSel = document.getElementById("ageFilterSelect");
    const sortSel = document.getElementById("sortSelect");
    if (ageSel) ageSel.value = "ALL";
    if (sortSel) sortSel.value = "default";
    renderShopGrid();
  });

  renderShopGrid();
}

function initProductPage() {
  if (document.body.dataset.page !== "product") return;

  const params = new URLSearchParams(window.location.search);
  const idParam = Number(params.get("id")) || 1;
  const product = PRODUCTS.find((p) => p.id === idParam) || PRODUCTS[0];

  const breadcrumbTitle = document.getElementById("breadcrumbTitle");
  if (breadcrumbTitle) breadcrumbTitle.textContent = product.name;
  document.title = `${product.name} | AL-HAMRA FASHIONS`;

  const container = document.getElementById("productDetailContainer");
  if (!container) return;

  let currentImgIdx = 0;
  let qty = 1;

  const thumbsHtml = product.images
    .map(
      (img, idx) =>
        `<img src="${img}" alt="${product.name} photo ${idx + 1}" class="gallery-thumb ${idx === 0 ? "active" : ""}" data-idx="${idx}" />`
    )
    .join("");

  container.innerHTML = `
    <div>
      <div class="gallery-main-box" id="galleryMainBox">
        <img src="${product.images[0]}" alt="${product.name}" id="galleryMainImg" />
        <button type="button" class="gallery-nav-btn gallery-prev" id="prevImgBtn" aria-label="Previous Image">‹</button>
        <button type="button" class="gallery-nav-btn gallery-next" id="nextImgBtn" aria-label="Next Image">›</button>
      </div>
      <div class="gallery-thumbs">${thumbsHtml}</div>
    </div>

    <div class="info-stack">
      <h1>${product.name}</h1>
      <span class="age-badge">${product.ageSize}</span>
      <p>${product.description}</p>

      <div class="price-box">
        <div>Price: <strong>Rs ${product.price}</strong></div>
        <div>Delivery Charges: <strong>Rs ${DELIVERY_FEE}</strong> (Fixed All Pakistan)</div>
        <div class="total-line" id="detailTotalLine">Total (1 item): Rs ${getProductTotal(product.price)}</div>
      </div>

      <div class="form-group">
        <label>Quantity</label>
        <div class="qty-stepper">
          <button type="button" id="qtyDecBtn" aria-label="Decrease quantity">−</button>
          <span id="qtyValSpan">1</span>
          <button type="button" id="qtyIncBtn" aria-label="Increase quantity">+</button>
        </div>
      </div>

      <div class="hero-cta-group">
        <button type="button" class="btn btn-primary" id="detailAddCartBtn">Add to Cart</button>
        <a href="${buildQuickWhatsAppUrl(product, 1)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" id="detailWaBtn">Order on WhatsApp</a>
        <button type="button" class="btn btn-outline" id="zoomToggleBtn">Toggle Zoom</button>
      </div>
    </div>
  `;

  const mainBox = document.getElementById("galleryMainBox");
  const mainImg = document.getElementById("galleryMainImg");
  const thumbs = container.querySelectorAll(".gallery-thumb");
  const qtySpan = document.getElementById("qtyValSpan");
  const totalLine = document.getElementById("detailTotalLine");
  const waBtn = document.getElementById("detailWaBtn");

  function setSlide(idx) {
    currentImgIdx = (idx + product.images.length) % product.images.length;
    mainImg.src = product.images[currentImgIdx];
    thumbs.forEach((t, i) => t.classList.toggle("active", i === currentImgIdx));
  }

  function syncQtyUi() {
    qtySpan.textContent = String(qty);
    totalLine.textContent = `Total (${qty} item${qty > 1 ? "s" : ""}): Rs ${product.price * qty + DELIVERY_FEE}`;
    waBtn.href = buildQuickWhatsAppUrl(product, qty);
  }

  document.getElementById("prevImgBtn")?.addEventListener("click", () => setSlide(currentImgIdx - 1));
  document.getElementById("nextImgBtn")?.addEventListener("click", () => setSlide(currentImgIdx + 1));
  thumbs.forEach((t) => {
    t.addEventListener("click", () => setSlide(Number(t.dataset.idx)));
  });

  document.getElementById("zoomToggleBtn")?.addEventListener("click", () => {
    mainBox.classList.toggle("zoomed");
  });

  document.getElementById("qtyDecBtn")?.addEventListener("click", () => {
    if (qty > 1) {
      qty -= 1;
      syncQtyUi();
    }
  });

  document.getElementById("qtyIncBtn")?.addEventListener("click", () => {
    qty += 1;
    syncQtyUi();
  });

  document.getElementById("detailAddCartBtn")?.addEventListener("click", (e) => {
    addToCart(product.id, qty);
    const btn = e.currentTarget;
    const oldText = btn.textContent;
    btn.textContent = "Added to Cart!";
    setTimeout(() => {
      btn.textContent = oldText;
    }, 1000);
  });
}

function renderCartPage() {
  if (document.body.dataset.page !== "cart") return;
  const container = document.getElementById("cartContainer");
  if (!container) return;

  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <p>Your shopping cart is currently empty.</p>
        <a href="shop.html" class="btn btn-primary">Browse Jackets</a>
      </div>
    `;
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const grandTotal = subtotal + DELIVERY_FEE;

  const itemsHtml = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <h3>${item.name}</h3>
          <span class="age-badge">${item.ageSize}</span>
          <p>Price: Rs ${item.price} each | Subtotal: <strong>Rs ${item.price * item.quantity}</strong></p>
          <div class="qty-stepper" style="margin-top:8px;">
            <button type="button" onclick="updateCartQty(${item.id}, -1)" aria-label="Decrease">−</button>
            <span>${item.quantity}</span>
            <button type="button" onclick="updateCartQty(${item.id}, 1)" aria-label="Increase">+</button>
          </div>
        </div>
        <button type="button" class="btn btn-outline btn-sm" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `
    )
    .join("");

  container.innerHTML = `
    <div class="cart-layout">
      <div class="card-box">${itemsHtml}</div>
      <aside class="card-box">
        <h2>Order Summary</h2>
        <div class="summary-row"><span>Subtotal</span><strong>Rs ${subtotal}</strong></div>
        <div class="summary-row"><span>Delivery Charges (Fixed)</span><strong>Rs ${DELIVERY_FEE}</strong></div>
        <div class="summary-total"><span>Grand Total</span><span>Rs ${grandTotal}</span></div>
        <div class="form-stack" style="margin-top:18px;">
          <a href="checkout.html" class="btn btn-primary btn-full">Proceed to Checkout</a>
          <a href="shop.html" class="btn btn-outline btn-full">Continue Shopping</a>
        </div>
      </aside>
    </div>
  `;
}

function initCheckoutPage() {
  if (document.body.dataset.page !== "checkout") return;

  const cart = getCart();
  const directSelectBox = document.getElementById("directJacketSelectorBox");
  const directQtyBox = document.getElementById("directQtyBox");
  const directSelect = document.getElementById("directJacketSelect");
  const directQtyInput = document.getElementById("directQtyInput");
  const summaryBox = document.getElementById("checkoutSummaryBox");
  const form = document.getElementById("checkoutForm");
  const errorEl = document.getElementById("checkoutError");

  if (directSelect) {
    directSelect.innerHTML = PRODUCTS.map(
      (p) => `<option value="${p.id}">${p.name} — ${p.ageSize} (Rs ${p.price} + Rs 200 = Rs ${getProductTotal(p.price)})</option>`
    ).join("");
  }

  function renderCheckoutSummary() {
    const activeCart = getCart();
    if (activeCart.length > 0) {
      if (directSelectBox) directSelectBox.style.display = "none";
      if (directQtyBox) directQtyBox.style.display = "none";

      const subtotal = activeCart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const grandTotal = subtotal + DELIVERY_FEE;

      summaryBox.innerHTML = `
        <h2>Order Summary (From Cart)</h2>
        ${activeCart
          .map((item) => {
            const product = PRODUCTS.find((p) => p.id === Number(item.id));
            const imagePath = product?.images?.[0] || item.image;
            return `
          <div class="checkout-product-row">
            <img class="checkout-product-image" src="${imagePath}" alt="${item.name}" />
            <div class="checkout-product-details">
              <strong>${item.name}</strong>
              <span>${item.ageSize}</span>
              <span>Quantity: ${item.quantity}</span>
            </div>
            <strong>Rs ${item.price * item.quantity}</strong>
          </div>
        `;
          })
          .join("")}
        <div class="summary-row"><span>Subtotal</span><strong>Rs ${subtotal}</strong></div>
        <div class="summary-row"><span>Fixed Delivery</span><strong>Rs ${DELIVERY_FEE}</strong></div>
        <div class="summary-total"><span>Grand Total</span><span>Rs ${grandTotal}</span></div>
      `;
    } else {
      if (directSelectBox) directSelectBox.style.display = "flex";
      if (directQtyBox) directQtyBox.style.display = "flex";

      const selectedId = Number(directSelect?.value) || 1;
      const qty = Math.max(1, Number(directQtyInput?.value) || 1);
      const product = PRODUCTS.find((p) => p.id === selectedId) || PRODUCTS[0];
      const subtotal = product.price * qty;
      const grandTotal = subtotal + DELIVERY_FEE;

      summaryBox.innerHTML = `
        <h2>Order Summary</h2>
        <div class="checkout-product-row">
          <img class="checkout-product-image" src="${product.images[0]}" alt="${product.name}" />
          <div class="checkout-product-details">
            <strong>${product.name}</strong>
            <span>${product.ageSize}</span>
            <span>Quantity: ${qty}</span>
          </div>
        </div>
        <div class="summary-row"><span>Quantity</span><strong>${qty}</strong></div>
        <div class="summary-row"><span>Subtotal</span><strong>Rs ${subtotal}</strong></div>
        <div class="summary-row"><span>Fixed Delivery</span><strong>Rs ${DELIVERY_FEE}</strong></div>
        <div class="summary-total"><span>Grand Total</span><span>Rs ${grandTotal}</span></div>
      `;
    }
  }

  directSelect?.addEventListener("change", renderCheckoutSummary);
  directQtyInput?.addEventListener("input", renderCheckoutSummary);
  renderCheckoutSummary();

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (errorEl) errorEl.textContent = "";

    const name = document.getElementById("customerName")?.value.trim() || "";
    const phone = document.getElementById("customerPhone")?.value.trim() || "";
    const whatsappInput = document.getElementById("customerWhatsapp")?.value.trim() || "";
    const address = document.getElementById("customerAddress")?.value.trim() || "";
    const city = document.getElementById("customerCity")?.value.trim() || "";
    const notes = document.getElementById("customerNotes")?.value.trim() || "None";

    if (!name || !phone || !address || !city) {
      if (errorEl) {
        errorEl.textContent = "Please fill in Full Name, Phone Number, Complete Delivery Address, and City.";
      }
      return;
    }

    const whatsappDisplay = whatsappInput || phone;
    const activeCart = getCart();

    let productLine = "";
    let ageLine = "";
    let qtyLine = "";
    let priceLine = "";

    if (activeCart.length > 0) {
      productLine = activeCart
        .map((i) => `${i.name} | Qty: ${i.quantity} | ${i.ageSize}`)
        .join("\n");
      ageLine = activeCart.map((i) => i.ageSize).join(", ");
      qtyLine = String(activeCart.reduce((s, i) => s + i.quantity, 0));
      const subtotal = activeCart.reduce((s, i) => s + i.price * i.quantity, 0);
      const grandTotal = subtotal + DELIVERY_FEE;
      priceLine = `Rs ${subtotal} + Rs ${DELIVERY_FEE} Delivery = Total Rs ${grandTotal}`;
    } else {
      const selectedId = Number(directSelect?.value) || 1;
      const qty = Math.max(1, Number(directQtyInput?.value) || 1);
      const product = PRODUCTS.find((p) => p.id === selectedId) || PRODUCTS[0];
      const subtotal = product.price * qty;
      const grandTotal = subtotal + DELIVERY_FEE;
      productLine = `${product.name} | Qty: ${qty} | ${product.ageSize}`;
      ageLine = product.ageSize;
      qtyLine = String(qty);
      priceLine = `Rs ${subtotal} + Rs ${DELIVERY_FEE} Delivery = Total Rs ${grandTotal}`;
    }

    const message = [
      "🔔 NEW ORDER - AL-HAMRA FASHIONS 🔔",
      `👤 Name: ${name}`,
      `📞 Phone: ${phone}`,
      `💬 WhatsApp: ${whatsappDisplay}`,
      `🏠 Address: ${address}`,
      `🏙️ City: ${city}`,
      `🧥 Product Details:\n${productLine}`,
      `👶 Age/Size: ${ageLine}`,
      `🔢 Quantity: ${qtyLine}`,
      `💰 Price: ${priceLine}`,
      "💵 Payment: Cash on Delivery (COD)",
      `📝 Notes: ${notes}`
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

function initContactPage() {
  if (document.body.dataset.page !== "contact") return;

  const form = document.getElementById("contactForm");
  const errorEl = document.getElementById("contactError");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (errorEl) errorEl.textContent = "";

    const name = document.getElementById("contactName")?.value.trim() || "";
    const phone = document.getElementById("contactPhone")?.value.trim() || "";
    const msg = document.getElementById("contactMessage")?.value.trim() || "";

    if (!name || !phone || !msg) {
      if (errorEl) errorEl.textContent = "Please enter your Name, Phone/WhatsApp, and Message.";
      return;
    }

    const text = `Salam Al-Hamra Fashions! Name: ${name}, Phone: ${phone}. Message: ${msg}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initHeaderAndFooter();
  initHomePage();
  initShopPage();
  initProductPage();
  renderCartPage();
  initCheckoutPage();
  initContactPage();
});