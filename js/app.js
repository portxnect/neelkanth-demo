/* ==========================================================================
   NEELKANTH SPICES - ARTISANAL INTERACTIVE ENGINE & SPOTLIGHT SHOWCASE
   ========================================================================== */

const SPICES_DATA = [
  { id: 1, name: "Ghati Masala", hindi: "घाटी मसाला", cat: "regional", img: "ghati-masala-jar.jpg", desc: "Authentic spicy Maharashtrian blend with deep roasted onion garlic flavor.", weights: ["250g Jar", "500g Pack", "1kg Pouch", "10kg Wholesale"] },
  { id: 2, name: "1 No. Kanda Lasun Masala", hindi: "१ नं. कांदा लसूण मसाला", cat: "regional", img: "kanda-lasun-masala-jar.jpg", desc: "Premium grade roasted onion garlic spice mix for thick aromatic curries.", weights: ["250g Jar", "500g Pack", "1kg", "10kg"] },
  { id: 3, name: "Kanda Lasun Masala (Til)", hindi: "कांदा लसूण मसाला (तीळ)", cat: "regional", img: "kanda-lasun-masala-jar.jpg", desc: "Traditional blend enriched with nutty roasted sesame seeds (Til).", weights: ["250g Jar", "500g Pack", "1kg", "10kg"] },
  { id: 4, name: "Dhana Powder", hindi: "धनिया पाउडर", cat: "pure", img: "trio-spices-jars.jpg", desc: "100% pure fragrant coriander seed powder ground to perfection.", weights: ["200g Jar", "500g", "1kg", "10kg"] },
  { id: 5, name: "1 No. Turmeric / Halad", hindi: "१ नं. हळद", cat: "pure", img: "trio-spices-jars.jpg", desc: "High curcumin content golden turmeric powder.", weights: ["200g Jar", "500g", "1kg", "10kg"] },
  { id: 6, name: "Turmeric / Halad", hindi: "हळद पाउडर", cat: "pure", img: "trio-spices-jars.jpg", desc: "Pure natural turmeric powder for rich color and health benefits.", weights: ["200g Jar", "500g", "1kg", "10kg"] },
  { id: 7, name: "Lal Mirch Powder RC Byadgi", hindi: "लाल मिर्च पाउडर (ब्याडगी)", cat: "pure", img: "trio-spices-jars.jpg", desc: "Vibrant red Byadgi chilli powder offering rich natural red color.", weights: ["200g Jar", "500g", "1kg", "10kg"] },
  { id: 8, name: "Tikha Mirchi P. 2G", hindi: "तीखा मिर्ची पाउडर 2G", cat: "pure", img: "trio-spices-jars.jpg", desc: "Extra spicy red chilli powder for those who love bold heat.", weights: ["200g Jar", "500g", "1kg", "10kg"] },
  { id: 9, name: "Lal Mirch Powder 3G", hindi: "लाल मिर्च पाउडर 3G", cat: "pure", img: "trio-spices-jars.jpg", desc: "Balanced spice & color red chilli powder mix.", weights: ["200g Jar", "500g", "1kg", "10kg"] },
  { id: 10, name: "Lal Mirch Powder STM", hindi: "लाल मिर्च पाउडर (STM)", cat: "pure", img: "trio-spices-jars.jpg", desc: "Steam sterilized high heat red chilli powder.", weights: ["200g Jar", "500g", "1kg", "10kg"] },
  { id: 11, name: "Sp. All In Masala", hindi: "स्पेशल ऑल इन वन मसाला", cat: "blended", img: "kitchen-king-jar.jpg", desc: "All-purpose master spice blend for vegetables, pulses & curries.", weights: ["250g Jar", "500g", "1kg", "10kg"] },
  { id: 12, name: "Meat Masala", hindi: "मीट मसाला", cat: "blended", img: "kitchen-king-jar.jpg", desc: "Rich aromatic spice mix tailored for tender mutton & meat gravies.", weights: ["250g Jar", "500g", "1kg", "10kg"] },
  { id: 13, name: "Chicken Masala", hindi: "चिकन मसाला", cat: "blended", img: "chicken-masala-jar.jpg", desc: "Finger-licking aromatic chicken curry spice mix.", weights: ["250g Jar", "500g", "1kg", "10kg"] },
  { id: 14, name: "Paav Bhaji Masala", hindi: "पाव भाजी मसाला", cat: "blended", img: "pav-bhaji-masala-jar.jpg", desc: "Authentic Mumbai style tangy and spicy Pav Bhaji masala.", weights: ["250g Jar", "500g", "1kg", "10kg"] },
  { id: 15, name: "Sambhar Masala", hindi: "सांभर मसाला", cat: "blended", img: "garam-masala-box.jpg", desc: "South Indian recipe Sambhar spice mix with roasted lentils & spices.", weights: ["200g Jar", "500g", "1kg", "10kg"] },
  { id: 16, name: "Kitchen King Masala", hindi: "किचन किंग मसाला", cat: "blended", img: "kitchen-king-jar.jpg", desc: "The king of all masalas! Enhances taste of any veg dish.", weights: ["250g Jar", "500g", "1kg", "10kg"] },
  { id: 17, name: "Tandoor Masala", hindi: "तंदूर मसाला", cat: "blended", img: "garam-masala-box.jpg", desc: "Smoky tandoori marinade spice mix for paneer, veggies & kebabs.", weights: ["200g Jar", "500g", "1kg", "10kg"] },
  { id: 18, name: "Chat Masala", hindi: "चाट मसाला", cat: "blended", img: "chat-masala-jar.jpg", desc: "Zesty, peppery & tangy sprinkle spice for chats, fruits & snacks.", weights: ["250g Jar", "500g", "1kg", "10kg"] },
  { id: 19, name: "Special Garam Masala", hindi: "स्पेशल गरम मसाला", cat: "blended", img: "garam-masala-jar.jpg", desc: "Hand-picked 15+ whole spice blend ground for royal aroma.", weights: ["200g Jar", "500g", "1kg Pouch", "10kg"] },
  { id: 20, name: "Biryani Masala", hindi: "बिरयानी मसाला", cat: "blended", img: "biryani-masala-jar.jpg", desc: "Fragrant saffron-cardamom aromatic Biryani spice blend.", weights: ["250g Jar", "500g", "1kg", "10kg"] },
  { id: 21, name: "Jeera Powder", hindi: "जीरा पाउडर", cat: "pure", img: "trio-spices-jars.jpg", desc: "Roasted cumin seed powder for buttermilk, curries & snacks.", weights: ["200g Jar", "500g", "1kg", "10kg"] },
  { id: 22, name: "Malvani Masala", hindi: "मालवणी मसाला", cat: "regional", img: "malvani-masala-jar.jpg", desc: "Famous Konkani coastal spicy roasted coconut & chillies masala.", weights: ["250g Jar", "500g", "1kg Pouch", "10kg"] },
  { id: 23, name: "Kala Masala", hindi: "काला मसाला", cat: "regional", img: "garam-masala-pouch.jpg", desc: "Traditional dark roasted aromatic Marathi spice blend.", weights: ["250g Jar", "500g", "1kg", "10kg"] },
  { id: 24, name: "Goda Masala", hindi: "गोडा मसाला", cat: "regional", img: "garam-masala-pouch.jpg", desc: "Sweetish-aromatic roasted coconut & stone flower spice mix.", weights: ["250g Jar", "500g", "1kg", "10kg"] },
  { id: 25, name: "Sunday Masala", hindi: "संडे मसाला", cat: "regional", img: "kitchen-king-jar.jpg", desc: "Special feast day meat & veg curry spice mix.", weights: ["250g Jar", "500g", "1kg", "10kg"] },
  { id: 26, name: "Misal Masala", hindi: "मिसळ मसाला", cat: "regional", img: "ghati-masala-jar.jpg", desc: "Fiery spicy tarri / kat masala for Kolhapuri & Puneri Misal.", weights: ["250g Jar", "500g", "1kg", "10kg"] },
  { id: 27, name: "Chole Masala", hindi: "छोले मसाला", cat: "blended", img: "garam-masala-box.jpg", desc: "Dark Punjabi style chickpea masala with dried pomegranate & amchur.", weights: ["200g Jar", "500g", "1kg", "10kg"] },
  { id: 28, name: "Solapuri Kala Masala", hindi: "सोलापूरी काला मसाला", cat: "regional", img: "ghati-masala-jar.jpg", desc: "Authentic spicy Solapuri black masala for spicy non-veg & veg gravies.", weights: ["250g Jar", "500g", "1kg", "10kg"] }
];

// SPOTLIGHT FEATURED PRODUCTS FOR LARQ-STYLE SHOWCASE (SECTION 4 RECREATION)
const SPOTLIGHT_ITEMS = [
  {
    id: 20,
    name: "Biryani Masala",
    hindi: "बिरयानी मसाला • Royal Dum Recipe",
    rating: "★ ★ ★ ★ ★ (5.0 / 140+ Orders)",
    desc: "A regal blend of green cardamom, mace, star anise, nutmeg, and royal cumin. Formulated to impart rich aromatic restaurant-style fragrance to Dum Biryani.",
    img: "biryani-transparent.png",
    weights: ["250g Jar", "500g Pack", "1kg Pouch"]
  },
  {
    id: 14,
    name: "Pav Bhaji Masala",
    hindi: "पाव भाजी मसाला • Mumbai Special",
    rating: "★ ★ ★ ★ ★ (4.9 / 210+ Orders)",
    desc: "Vibrant red & tangy spice formulation featuring dried pomegranate, Byadgi chillies, fennel, and stone-ground spices for street-style Pav Bhaji.",
    img: "pav-bhaji-transparent.png",
    weights: ["250g Jar", "500g Pack", "1kg Pouch"]
  },
  {
    id: 2,
    name: "Kanda Lasun Masala",
    hindi: "कांदा लसूण मसाला • Roasted Garlic",
    rating: "★ ★ ★ ★ ★ (5.0 / 300+ Orders)",
    desc: "Deep roasted onion & garlic Marathi specialty. Infused with roasted sesame seeds and dark chillies for rich curry gravies.",
    img: "kanda-lasun-transparent.png",
    weights: ["250g Jar", "500g Pack", "1kg Pouch"]
  },
  {
    id: 22,
    name: "Malvani Masala",
    hindi: "मालवणी मसाला • Konkani Recipe",
    rating: "★ ★ ★ ★ ★ (4.9 / 180+ Orders)",
    desc: "Coastal Konkan signature masala ground with roasted dry coconut, coriander, black pepper, and spicy red chillies for curries & fries.",
    img: "malvani-transparent.png",
    weights: ["250g Jar", "500g Pack", "1kg Pouch"]
  },
  {
    id: 16,
    name: "Kitchen King Masala",
    hindi: "किचन किंग मसाला • All-In-One Master",
    rating: "★ ★ ★ ★ ★ (5.0 / 250+ Orders)",
    desc: "The universal master masala for every dish! Perfectly balanced for daily vegetables, lentils, paneer gravies, and curries.",
    img: "kitchen-king-transparent.png",
    weights: ["250g Jar", "500g Pack", "1kg Pouch"]
  }
];

const CLIENT_WHATSAPP_NUMBER = "919152801045"; // Nitesh Mishra
let activeSpotlightIndex = 0;
let spotlightInterval = null;

document.addEventListener("DOMContentLoaded", () => {
  initCustomCursor();
  initNavDrawer();
  initScrollAnimations();
  initSpotlightShowcase();
  initParallaxEffects();
  renderPantryCatalog(SPICES_DATA);
  initSearchAndFilter();
  initWhatsAppCalc();
});

/* --- 1. CUSTOM CURSOR TRACKER --- */
function initCustomCursor() {
  const cursor = document.getElementById("custom-cursor");
  const cursorText = document.getElementById("cursor-text");
  if (!cursor) return;

  window.addEventListener("mousemove", (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
  });

  document.addEventListener("mouseover", (e) => {
    const target = e.target.closest(".jar-slide-card, .pantry-card, .rate-poster-card, .spotlight-thumb, a, button");
    if (target) {
      cursor.classList.add("active");
      if (target.classList.contains("jar-slide-card") || target.classList.contains("pantry-card") || target.classList.contains("spotlight-thumb")) {
        if (cursorText) cursorText.textContent = "VIEW PRODUCT";
      } else {
        if (cursorText) cursorText.textContent = "DISCOVER";
      }
    } else {
      cursor.classList.remove("active");
    }
  });
}

/* --- 2. FULL-PAGE MENU DRAWER --- */
function initNavDrawer() {
  const drawer = document.getElementById("nav-drawer");
  const toggleBtn = document.getElementById("menu-toggle-btn");
  const closeBtn = document.getElementById("nav-drawer-close");
  const links = document.querySelectorAll(".drawer-link");

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener("click", () => drawer.classList.add("open"));
  }
  if (closeBtn && drawer) {
    closeBtn.addEventListener("click", () => drawer.classList.remove("open"));
  }
  links.forEach((l) => {
    l.addEventListener("click", () => drawer.classList.remove("open"));
  });
}

/* --- 3. SCROLL REVEAL ENGINE --- */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  }, observerOptions);

  document.querySelectorAll(".reveal-up, .reveal-fade").forEach((el) => {
    observer.observe(el);
  });
}

/* --- 4. LARQ-STYLE INTERACTIVE PRODUCT SPOTLIGHT SHOWCASE (AUTO & CLICK SWITCH) --- */
function initSpotlightShowcase() {
  const thumbsContainer = document.getElementById("spotlight-thumbs-container");
  if (!thumbsContainer) return;

  // Render Thumbnails
  thumbsContainer.innerHTML = SPOTLIGHT_ITEMS.map(
    (item, index) => `
    <div class="spotlight-thumb ${index === 0 ? 'active' : ''}" onclick="switchSpotlight(${index})">
      <img src="assets/images/${item.img}" alt="${item.name}">
    </div>
  `
  ).join("");

  // Start Auto Switcher (Every 4.5 seconds)
  startSpotlightAutoPlay();
}

function switchSpotlight(index) {
  activeSpotlightIndex = index;
  const item = SPOTLIGHT_ITEMS[index];

  const mainImg = document.getElementById("spotlight-main-img");
  const title = document.getElementById("spotlight-title");
  const hindi = document.getElementById("spotlight-hindi");
  const rating = document.getElementById("spotlight-rating");
  const desc = document.getElementById("spotlight-desc");
  const weightsBox = document.getElementById("spotlight-weights-box");
  const orderBtn = document.getElementById("btn-spotlight-order-cta");

  if (mainImg) {
    mainImg.style.opacity = "0";
    mainImg.style.transform = "scale(0.9)";
    setTimeout(() => {
      mainImg.src = `assets/images/${item.img}`;
      mainImg.style.opacity = "1";
      mainImg.style.transform = "scale(1)";
    }, 200);
  }

  if (title) title.textContent = item.name;
  if (hindi) hindi.textContent = item.hindi;
  if (rating) rating.textContent = item.rating;
  if (desc) desc.textContent = item.desc;

  if (weightsBox) {
    weightsBox.innerHTML = item.weights
      .map((w, i) => `<button class="weight-pill-btn ${i === 0 ? 'active' : ''}">${w}</button>`)
      .join("");
  }

  if (orderBtn) {
    orderBtn.onclick = () => orderPantryItem(item.name, item.id);
  }

  // Update Thumbnail Active State
  const thumbs = document.querySelectorAll(".spotlight-thumb");
  thumbs.forEach((t, i) => {
    if (i === index) t.classList.add("active");
    else t.classList.remove("active");
  });

  // Reset Timer
  startSpotlightAutoPlay();
}

function startSpotlightAutoPlay() {
  if (spotlightInterval) clearInterval(spotlightInterval);
  spotlightInterval = setInterval(() => {
    activeSpotlightIndex = (activeSpotlightIndex + 1) % SPOTLIGHT_ITEMS.length;
    switchSpotlight(activeSpotlightIndex);
  }, 4500);
}

/* --- 5. RENDER ALL 28 SPICES IN PANTRY CATALOG --- */
function renderPantryCatalog(items) {
  const grid = document.getElementById("pantry-grid-container");
  if (!grid) return;

  if (items.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 40px; color: var(--color-text-muted);">No products found matching your search.</div>`;
    return;
  }

  grid.innerHTML = items
    .map(
      (item, idx) => `
    <div class="pantry-card reveal-up" style="transition-delay: ${(idx % 4) * 0.08}s;" data-cat="${item.cat}">
      <div class="pantry-card-image-box">
        <img src="assets/images/${item.img}" alt="${item.name}" loading="lazy">
      </div>
      <div>
        <span class="pantry-card-num">#${item.id < 10 ? '0' + item.id : item.id} • ${item.cat.toUpperCase()}</span>
        <h3>${item.name}</h3>
        <div class="pantry-card-hindi">${item.hindi}</div>
        <p class="pantry-card-desc">${item.desc}</p>
      </div>
      
      <div class="pantry-card-actions">
        <select class="pantry-weight-select" id="pantry-weight-${item.id}">
          ${item.weights.map((w) => `<option value="${w}">${w}</option>`).join("")}
        </select>
        <button class="btn-wa-order" onclick="orderPantryItem('${item.name}', ${item.id})">
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
          Order
        </button>
      </div>
    </div>
  `
    )
    .join("");

  initScrollAnimations();
}

/* --- 6. SEARCH & FILTER --- */
function initSearchAndFilter() {
  const searchInput = document.getElementById("pantry-search-input");
  const tabs = document.querySelectorAll(".pantry-tab");

  let currentCat = "all";
  let searchQuery = "";

  function filter() {
    let filtered = SPICES_DATA.filter((item) => {
      const matchCat = currentCat === "all" || item.cat === currentCat;
      const matchQuery =
        item.name.toLowerCase().includes(searchQuery) ||
        item.hindi.toLowerCase().includes(searchQuery) ||
        item.desc.toLowerCase().includes(searchQuery);
      return matchCat && matchQuery;
    });
    renderPantryCatalog(filtered);
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      filter();
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      currentCat = tab.getAttribute("data-cat");
      filter();
    });
  });
}

/* --- 7. DIRECT WHATSAPP ORDER ITEM --- */
function orderPantryItem(name, id) {
  const select = document.getElementById(`pantry-weight-${id}`);
  const weight = select ? select.value : "Standard";

  const message = `Hello Neelkanth Enterprises,\n\nI want to order/inquire:\n *Product*: ${name}\n *Packaging/Quantity*: ${weight}\n\nPlease share availability and wholesale price.`;
  const url = `https://wa.me/${CLIENT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

/* --- 8. WHATSAPP BULK CALCULATOR --- */
function initWhatsAppCalc() {
  const select = document.getElementById("calc-spice-select");
  if (!select) return;

  select.innerHTML = SPICES_DATA.map((s) => `<option value="${s.name}">${s.name} (${s.hindi})</option>`).join("");

  const btn = document.getElementById("btn-send-calc-wa");
  if (btn) {
    btn.addEventListener("click", () => {
      const spice = select.value;
      const qty = document.getElementById("calc-qty").value || "10";
      const unit = document.getElementById("calc-unit").value || "Kg";
      const name = document.getElementById("calc-name").value || "Buyer";
      const city = document.getElementById("calc-city").value || "Mumbai / Palghar";

      const message = `Hello Nitesh Mishra / Neelkanth Enterprises,\n\nBulk Order Inquiry:\n\n *Client Name*: ${name}\n *City*: ${city}\n *Masala*: ${spice}\n *Quantity*: ${qty} ${unit}\n\nPlease inform current wholesale rate.`;
      const url = `https://wa.me/${CLIENT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank");
    });
  }
}

/* --- 9. LIGHTBOX MODAL --- */
function openLightbox(imgUrl) {
  const modal = document.getElementById("lightbox-modal");
  const modalImg = document.getElementById("lightbox-img");
  if (modal && modalImg) {
    modalImg.src = imgUrl;
    modal.classList.add("active");
  }
}

function closeLightbox() {
  const modal = document.getElementById("lightbox-modal");
  if (modal) modal.classList.remove("active");
}

/* --- 10. PARALLAX SCROLLING & 3D CURSOR INTERACTION ENGINE --- */
function initParallaxEffects() {
  const spotlightSection = document.getElementById("spotlight");
  const spotlightContainer = document.querySelector(".spotlight-container");
  const spotlightJar = document.getElementById("spotlight-main-img");
  const manifestoSection = document.getElementById("manifesto");
  const watermark = document.getElementById("manifesto-watermark");
  const parallaxBadges = document.querySelectorAll(".parallax-badge");
  const parallaxOrbs = document.querySelectorAll(".parallax-bg");

  let ticking = false;

  // 1. Scroll-Driven Parallax Observer
  function onScroll() {
    const scrollY = window.scrollY;

    // A. Parallax Watermark Text Translation
    if (manifestoSection && watermark) {
      const rect = manifestoSection.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const offset = (rect.top / window.innerHeight) * 120;
        watermark.style.transform = `translate(calc(-50% + ${offset}px), -50%)`;
      }
    }

    // B. Floating Parallax Spice Badges
    if (spotlightSection) {
      const sRect = spotlightSection.getBoundingClientRect();
      if (sRect.top < window.innerHeight && sRect.bottom > 0) {
        const relativeScroll = window.innerHeight - sRect.top;

        parallaxBadges.forEach((badge) => {
          const speed = parseFloat(badge.getAttribute("data-speed") || "0.2");
          const yPos = relativeScroll * speed * 0.4;
          badge.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });

        parallaxOrbs.forEach((orb) => {
          const speed = parseFloat(orb.getAttribute("data-speed") || "0.15");
          const yPos = relativeScroll * speed * 0.3;
          orb.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
      }
    }

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  });

  // Initial trigger
  onScroll();

  // 2. Mouse 3D Tilt Interaction on Spotlight Stage Jar
  if (spotlightContainer && spotlightJar) {
    spotlightContainer.addEventListener("mousemove", (e) => {
      const rect = spotlightContainer.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const rotateX = (-y / rect.height) * 18; // Max 18 deg tilt
      const rotateY = (x / rect.width) * 18;

      spotlightJar.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    spotlightContainer.addEventListener("mouseleave", () => {
      spotlightJar.style.transform = "";
    });
  }
}
