const API = "http://localhost:5000/api";
const API_BASE = "http://localhost:5000";

// Mobile menu toggle
document.getElementById("menu-toggle").addEventListener("click", () => {
  const menu = document.getElementById("mobile-menu");
  menu.classList.toggle("hidden");
});

// State
let allProducts = [];

// ── Smooth Scroll Helper ─────────────────────────────────────────────────────

function smoothScrollTo(el) {
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Setup all anchor links with hash to use smooth scroll
function setupSmoothScrollLinks() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId === "#") return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        smoothScrollTo(target);
        // Close mobile menu if open
        const mobileMenu = document.getElementById("mobile-menu");
        if (!mobileMenu.classList.contains("hidden")) {
          mobileMenu.classList.add("hidden");
        }
      }
    });
  });
}

// ── Hero Content Transition Helper ───────────────────────────────────────────

function animateHeroContent() {
  const elements = [
    document.getElementById("hero-title"),
    document.getElementById("hero-description"),
    document.getElementById("swatch-container"),
    document.getElementById("hero-price"),
    document.querySelector("#hero-section .bg-primary"),
  ];
  elements.forEach((el) => {
    if (!el) return;
    el.classList.remove("hero-content-enter");
    // Force reflow to restart animation
    void el.offsetWidth;
    el.classList.add("hero-content-enter");
  });
}

// ── Swatch Click Handler ─────────────────────────────────────────────────────

function setupSwatchClicks() {
  const container = document.getElementById("swatch-container");
  if (!container) return;
  container.querySelectorAll(".swatch").forEach((swatch) => {
    swatch.addEventListener("click", () => {
      // Remove active state from all
      container.querySelectorAll(".swatch").forEach((s) => {
        s.classList.remove("swatch-active");
        s.classList.remove("border-2", "border-primary");
        s.classList.add("border", "border-ash");
      });
      // Set active on clicked
      swatch.classList.add("swatch-active");
      swatch.classList.remove("border", "border-ash");
      swatch.classList.add("border-2", "border-primary");
    });
  });
}

// ── Fetch & Render ──────────────────────────────────────────────────────────

async function fetchProducts() {
  try {
    const res = await fetch(`${API}/products`);
    const data = await res.json();
    allProducts = data;
    renderHero(data);
    renderProducts(data);
    renderDetails(data);
    attachImageFallbacks(document.body);
    setupSwatchClicks();
  } catch (err) {
    console.error("Failed to fetch products:", err);
  }
}

async function fetchCapsules() {
  try {
    const res = await fetch(`${API}/capsules`);
    const data = await res.json();
    renderCapsules(data);
    attachImageFallbacks(document.body);
  } catch (err) {
    console.error("Failed to fetch capsules:", err);
  }
}

// ── Render Functions ────────────────────────────────────────────────────────

function renderHero(products) {
  if (!products.length) return;
  const product = products[0];
  const heroImg = document.getElementById("hero-image");
  if (!heroImg) return;
  const imgUrl = product.image_urls?.[0];
  heroImg.src = imgUrl ? apiImageUrl(imgUrl) : placeholderImg(product.name);
  heroImg.alt = product.name;

  const titleEl = document.getElementById("hero-title");
  const descEl = document.getElementById("hero-description");
  const priceEl = document.getElementById("hero-price");
  if (titleEl) titleEl.textContent = product.name;
  if (descEl) descEl.textContent = product.description || "Premium quality product.";
  if (priceEl) priceEl.textContent = `฿${product.base_price?.toLocaleString() || "0"}`;

  // Update counter
  const counterEl = document.getElementById("hero-counter");
  const total = Math.min(products.length, 4);
  if (counterEl) counterEl.textContent = `01 / ${String(total).padStart(2, "0")}`;

  // Render color swatches from variants
  const swatchContainer = document.getElementById("swatch-container");
  if (swatchContainer) {
    if (product.variants?.length) {
      const uniqueColors = [...new Set(product.variants.map((v) => v.color))];
      swatchContainer.innerHTML = uniqueColors
        .map((color, idx) => {
          const hex = colorToHex(color);
          const isFirst = idx === 0;
          return `<span class="swatch w-7 h-7 rounded-full cursor-pointer transition-all duration-300 ease-in-out hover:scale-125 active:scale-95 ${isFirst ? "border-2 border-primary swatch-active" : "border border-ash"}" style="background-color: ${hex};" data-color="${hex}"></span>`;
        })
        .join("");
      setupSwatchClicks();
    } else {
      // Keep default swatches
      swatchContainer.innerHTML = `
        <span class="swatch w-7 h-7 rounded-full border-2 border-primary cursor-pointer transition-all duration-300 ease-in-out hover:scale-125 active:scale-95 swatch-active" style="background-color: #0B0B0B;" data-color="#0B0B0B"></span>
        <span class="swatch w-7 h-7 rounded-full border border-ash cursor-pointer transition-all duration-300 ease-in-out hover:scale-125 active:scale-95" style="background-color: #D9D9D9;" data-color="#D9D9D9"></span>
        <span class="swatch w-7 h-7 rounded-full border border-ash cursor-pointer transition-all duration-300 ease-in-out hover:scale-125 active:scale-95" style="background-color: #6B6762;" data-color="#6B6762"></span>
      `;
      setupSwatchClicks();
    }
  }

  // Trigger fade-in animation on hero text content
  animateHeroContent();
}

function renderProducts(products) {
  const grid = document.getElementById("products-grid");
  if (!products.length) {
    grid.innerHTML = `<p class="col-span-full text-center text-granite text-sm tracking-widest uppercase">No products available yet.</p>`;
    return;
  }

  grid.innerHTML = products
    .map(
      (p) => `
    <div class="product-card" data-id="${p._id}">
      <div class="aspect-[3/4] bg-lightgray overflow-hidden mb-4">
        <img src="${p.image_urls?.[0] ? apiImageUrl(p.image_urls[0]) : placeholderImg(p.name)}" alt="${p.name}" class="product-card-img w-full h-full object-cover" />
      </div>
      <h3 class="font-sans text-xs font-bold uppercase tracking-widest mb-1">${p.name}</h3>
      <p class="font-sans text-sm text-granite">฿${p.base_price?.toLocaleString() || "0"}</p>
    </div>`
    )
    .join("");

  // Reset animations by re-adding cards with staggered delays
  grid.querySelectorAll(".product-card").forEach((card, i) => {
    card.style.animation = "none";
    card.offsetHeight; // force reflow
    card.style.animation = `fadeInUp 0.5s ease-in-out forwards`;
    card.style.animationDelay = `${0.05 + i * 0.05}s`;
  });

  // Card clicks → update hero section with smooth scroll
  grid.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", () => {
      const product = products.find((p) => p._id === card.dataset.id);
      if (product) {
        renderHero([product]);
        renderDetails([product]);
        smoothScrollTo(document.getElementById("hero-section"));
      }
    });
  });
}

function renderDetails(products) {
  if (!products.length) return;
  const product = products[0];

  // Measurement
  const measEl = document.getElementById("detail-measurement");
  if (product.measurements) {
    const m = product.measurements;
    measEl.innerHTML = `
      ${m.width ? `<p>Width: ${m.width}</p>` : ""}
      ${m.height ? `<p>Height: ${m.height}</p>` : ""}
      ${m.depth ? `<p>Depth: ${m.depth}</p>` : ""}
    `.trim() || `<p>Standard sizing</p>`;
  } else {
    measEl.innerHTML = `<p>Width: 80 cm</p><p>Height: 180 cm</p><p>Depth: 35 cm</p>`;
  }

  // Material
  const matEl = document.getElementById("detail-material");
  matEl.textContent = product.material || "Premium quality materials. Built to last.";

  // Specifications
  const specEl = document.getElementById("detail-specifications");
  specEl.textContent = product.specifications || "Engineered for durability and everyday use. Designed with minimalism in mind.";
}

function renderCapsules(capsules) {
  const grid = document.getElementById("capsules-grid");
  if (!capsules.length) {
    grid.innerHTML = `<p class="col-span-full text-center text-granite text-sm tracking-widest uppercase">No capsules available yet.</p>`;
    return;
  }

  grid.innerHTML = capsules
    .map(
      (c) => `
    <div class="capsule-card" data-id="${c._id}">
      <div class="aspect-[4/3] bg-lightgray overflow-hidden mb-4">
        <img src="${c.image_url ? apiImageUrl(c.image_url) : placeholderImg(c.title)}" alt="${c.title}" class="capsule-card-img w-full h-full object-cover" />
      </div>
      <h3 class="font-sans text-sm font-bold uppercase tracking-widest mb-1">${c.title}</h3>
      <p class="font-sans text-xs text-granite leading-relaxed mb-2">${c.description || ""}</p>
      <span class="font-sans text-xs font-medium tracking-widest text-granite uppercase">${c.products?.length || 0} Pieces</span>
    </div>`
    )
    .join("");

  // Reset animations
  grid.querySelectorAll(".capsule-card").forEach((card, i) => {
    card.style.animation = "none";
    card.offsetHeight;
    card.style.animation = `fadeInUp 0.5s ease-in-out forwards`;
    card.style.animationDelay = `${0.05 + i * 0.05}s`;
  });

  grid.querySelectorAll(".capsule-card").forEach((card) => {
    card.addEventListener("click", () => {
      const capsule = capsules.find((c) => c._id === card.dataset.id);
      if (capsule) renderCapsuleDetail(capsule);
    });
  });
}

function renderCapsuleDetail(capsule) {
  if (capsule.products?.length) {
    renderProducts(capsule.products);
    smoothScrollTo(document.getElementById("products"));
  }
}

// ── Helpers ─────────────────────────────────────────────────────────────────

function apiImageUrl(path) {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return API_BASE + path;
}

function colorToHex(color) {
  const map = {
    black: "#0B0B0B",
    white: "#F5F5F5",
    gray: "#6B6762",
    grey: "#6B6762",
    silver: "#BCBAB4",
    "matte black": "#0B0B0B",
    "matte white": "#F5F5F5",
  };
  return map[color.toLowerCase()] || "#0B0B0B";
}

function placeholderImg(label) {
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" fill="#D9D9D9"><rect width="400" height="500"/><text x="200" y="250" text-anchor="middle" fill="#6B6762" font-family="sans-serif" font-size="14" dy=".3em">${label}</text></svg>`)}`;
}

// ── Image Fallback ───────────────────────────────────────────────────────────

function attachImageFallbacks(root) {
  root.querySelectorAll("img").forEach((img) => {
    img.onerror = function () {
      const fallback = document.createElement("div");
      fallback.className = "img-fallback";
      fallback.textContent = img.alt || "Image";
      const parent = img.parentElement;
      if (parent) {
        parent.replaceChild(fallback, img);
      }
    };
  });
}

// ── Newsletter Form ──────────────────────────────────────────────────────────

document.getElementById("newsletter-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = e.target.querySelector('input[type="email"]');
  if (input?.value) {
    alert("Thank you for subscribing!");
    input.value = "";
  }
});

// ── Init ────────────────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  setupSmoothScrollLinks();
  fetchProducts();
  fetchCapsules();
});