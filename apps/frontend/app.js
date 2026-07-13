const API = "http://localhost:5000/api";

// Mobile menu toggle
document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("mobile-menu").classList.toggle("hidden");
});

// State
let allProducts = [];

// ── Fetch & Render ──────────────────────────────────────────────────────────

async function fetchProducts() {
  try {
    const res = await fetch(`${API}/products`);
    const data = await res.json();
    allProducts = data;
    renderProducts(data);
    renderHero(data);
    attachImageFallbacks(document.body);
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
  const main = products[0];
  const d1 = products[1] || products[0];
  const d2 = products[2] || products[0];

  document.getElementById("hero-image").src = main.image_urls?.[0] || placeholderImg(main.name);
  document.getElementById("hero-detail-1").src = d1.image_urls?.[0] || placeholderImg(d1.name);
  document.getElementById("hero-detail-2").src = d2.image_urls?.[0] || placeholderImg(d2.name);
}

function renderProducts(products) {
  const grid = document.getElementById("products-grid");
  if (!products.length) {
    grid.innerHTML = `<p class="col-span-full text-center text-warmgrey text-sm tracking-widest uppercase">No products available yet.</p>`;
    return;
  }

  grid.innerHTML = products
    .map(
      (p) => `
    <div class="product-card border border-charcoal bg-cream cursor-pointer" data-id="${p._id}">
      <div class="product-img aspect-[3/4] bg-taupe flex items-center justify-center overflow-hidden border-b border-charcoal">
        <img src="${p.image_urls?.[0] || placeholderImg(p.name)}" alt="${p.name}" class="w-full h-full object-cover" />
      </div>
      <div class="p-4">
        <h3 class="font-heading text-xs uppercase tracking-widest mb-1">${p.name}</h3>
        <p class="font-serif text-sm text-warmgrey">฿${p.base_price.toLocaleString()}</p>
        <div class="thumb-row flex gap-2 mt-3">
          ${(p.image_urls || [])
            .slice(0, 4)
            .map(
              (url, i) =>
                `<button class="thumb-btn w-10 h-10 border border-charcoal overflow-hidden flex-shrink-0 ${i === 0 ? "active" : ""}" data-src="${url}">
                  <img src="${url}" alt="thumb" class="w-full h-full object-cover" />
                </button>`
            )
            .join("")}
        </div>
      </div>
    </div>`
    )
    .join("");

  // Thumbnail clicks
  grid.querySelectorAll(".thumb-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const card = btn.closest(".product-card");
      card.querySelector(".product-img img").src = btn.dataset.src;
      card.querySelectorAll(".thumb-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Card clicks → detail panel
  grid.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", () => {
      const product = products.find((p) => p._id === card.dataset.id);
      if (product) renderProductDetail(product);
    });
  });
}

function renderCapsules(capsules) {
  const grid = document.getElementById("capsules-grid");
  if (!capsules.length) {
    grid.innerHTML = `<p class="col-span-full text-center text-warmgrey text-sm tracking-widest uppercase">No capsules available yet.</p>`;
    return;
  }

  grid.innerHTML = capsules
    .map(
      (c) => `
    <div class="capsule-card border border-charcoal bg-cream p-6 cursor-pointer" data-id="${c._id}">
      <div class="aspect-video bg-taupe flex items-center justify-center overflow-hidden border border-charcoal mb-4">
        <img src="${c.image_url || placeholderImg(c.title)}" alt="${c.title}" class="w-full h-full object-cover" />
      </div>
      <h3 class="font-heading text-sm uppercase tracking-widest mb-2">${c.title}</h3>
      <p class="font-serif text-xs text-warmgrey italic mb-3">${c.description || ""}</p>
      <span class="text-xs text-burgundy tracking-widest uppercase">${c.products?.length || 0} Pieces</span>
    </div>`
    )
    .join("");

  grid.querySelectorAll(".capsule-card").forEach((card) => {
    card.addEventListener("click", () => {
      const capsule = capsules.find((c) => c._id === card.dataset.id);
      if (capsule) renderCapsuleDetail(capsule);
    });
  });
}

function renderProductDetail(product) {
  const panel = document.getElementById("product-detail");
  panel.innerHTML = `
    <div class="border border-charcoal p-4">
      <img src="${product.image_urls?.[0] || placeholderImg(product.name)}" alt="${product.name}" class="w-full aspect-square object-cover mb-4" />
      <h4 class="font-heading text-sm uppercase tracking-widest mb-1">${product.name}</h4>
      <p class="font-serif text-sm text-burgundy mb-3">฿${product.base_price.toLocaleString()}</p>
      <p class="text-xs text-warmgrey mb-4">${product.description || ""}</p>
      <div class="space-y-2">
        ${(product.variants || [])
          .map(
            (v) => `
          <div class="flex justify-between text-xs border-b border-charcoal pb-2">
            <span>${v.color} / ${v.size}</span>
            <span class="${v.stock > 0 ? "text-burgundy" : "text-warmgrey"}">${v.stock > 0 ? `${v.stock} in stock` : "Sold out"}</span>
          </div>`
          )
          .join("")}
      </div>
    </div>
  `;
  attachImageFallbacks(panel);
}

function renderCapsuleDetail(capsule) {
  const panel = document.getElementById("capsule-detail");
  panel.innerHTML = `
    <div class="border border-charcoal p-4">
      <img src="${capsule.image_url || placeholderImg(capsule.title)}" alt="${capsule.title}" class="w-full aspect-video object-cover mb-4" />
      <h4 class="font-heading text-sm uppercase tracking-widest mb-1">${capsule.title}</h4>
      <p class="font-serif text-xs text-warmgrey italic mb-3">${capsule.description || ""}</p>
      <div class="space-y-2">
        ${(capsule.products || [])
          .map(
            (p) => `
          <div class="flex justify-between items-center text-xs border-b border-charcoal pb-2">
            <span>${p.name}</span>
            <span class="text-burgundy">฿${p.base_price?.toLocaleString()}</span>
          </div>`
          )
          .join("")}
      </div>
    </div>
  `;
  attachImageFallbacks(panel);
}

function placeholderImg(label) {
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" fill="#F0E9E3"><rect width="400" height="500"/><text x="200" y="250" text-anchor="middle" fill="#AD9D8D" font-family="sans-serif" font-size="14" dy=".3em">${label}</text></svg>`)}`;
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

// ── Init ────────────────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  fetchProducts();
  fetchCapsules();
});
