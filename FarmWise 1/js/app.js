// =====================================
// FARMWISE DASHBOARD + MARKET COMPARISON
// =====================================
const ROOT = location.pathname.includes("/pages/") ? "../" : "";
const currentUser = JSON.parse(localStorage.getItem("farmwiseCurrentUser"));
if (!currentUser) window.location.href = `${ROOT}login.html`;

const peso = (value) => `₱${Number(value).toFixed(2)}`;
const cropVisual = (c) =>
  c.image
    ? `<img src="${ROOT}assets/crops/${c.image}" alt="Fresh ${c.name}" loading="lazy">`
    : c.emoji;
const crops = [
  { name: "Mango", emoji: "🥭", image: "mango.png", tag: "Fruit" },
  { name: "Eggplant", emoji: "🍆", image: "eggplant.png", tag: "Vegetable" },
  { name: "Ginger", emoji: "🫚", image: "ginger.png", tag: "Root crop" },
  { name: "Pechay", emoji: "🥬", image: "pechay.png", tag: "Leafy vegetable" },
  { name: "Banana", emoji: "🍌", image: "banana.png", tag: "Fruit" },
  { name: "Tomato", emoji: "🍅", image: "tomato.png", tag: "Vegetable" },
  { name: "Carrot", emoji: "🥕", image: "carrot.png", tag: "Root crop" },
  { name: "Corn", emoji: "🌽", image: "corn.png", tag: "Grain" },
  {
    name: "Sweet Potato",
    emoji: "🍠",
    image: "sweet-potato.jpg",
    tag: "Root crop",
  },
  {
    name: "Bell Pepper",
    emoji: "🫑",
    image: "bell-pepper.jpg",
    tag: "Vegetable",
  },
  {
    name: "Bitter Gourd (Ampalaya)",
    emoji: "🥒",
    image: "bitter-gourd.jpg",
    tag: "Vegetable",
  },
  {
    name: "String Beans",
    emoji: "🫘",
    image: "string-beans.jpg",
    tag: "Vegetable",
  },
  { name: "Squash", emoji: "🎃", image: "squash.jpg", tag: "Vegetable" },
  { name: "Okra", emoji: "🌱", image: "okra.jpg", tag: "Vegetable" },
  { name: "Cucumber", emoji: "🥒", image: "cucumber.jpg", tag: "Vegetable" },
  { name: "Watermelon", emoji: "🍉", image: "watermelon.jpg", tag: "Fruit" },
];

// Published historical observations only. Null means no verified record in the cited material.
// Source/date/type are attached to each observation; no values are fabricated for empty markets.
const marketPrices = [
  {
    crop: "Mango",
    market: "Cogon Market",
    price: 110,
    date: "2022-11-02",
    type: "Retail",
    source: "Previously identified local market price report (Nov. 2, 2022)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Mango",
    market: "Carmen Public Market",
    price: 120,
    date: "2022-11-02",
    type: "Retail",
    source: "Previously identified local market price report (Nov. 2, 2022)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Eggplant",
    market: "Cogon Market",
    price: "30–80",
    date: "2022-11-02",
    type: "Retail range",
    source: "Previously identified local market price report (Nov. 2, 2022)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Eggplant",
    market: "Carmen Public Market",
    price: 40,
    date: "2022-11-02",
    type: "Retail",
    source: "Previously identified local market price report (Nov. 2, 2022)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Ginger",
    market: "Cogon Market",
    price: 60,
    date: "2022-11-02",
    type: "Retail",
    source: "Previously identified local market price report (Nov. 2, 2022)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Ginger",
    market: "Carmen Public Market",
    price: 80,
    date: "2022-11-02",
    type: "Retail",
    source: "Previously identified local market price report (Nov. 2, 2022)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Pechay",
    market: "Cogon Market",
    price: 55,
    date: "2022-11-02",
    type: "Retail",
    source: "Previously identified local market price report (Nov. 2, 2022)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Pechay",
    market: "Carmen Public Market",
    price: 70,
    date: "2022-11-02",
    type: "Retail",
    source: "Previously identified local market price report (Nov. 2, 2022)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Banana",
    market: "Cogon Market",
    price: "15–20",
    date: "2022-11-02",
    type: "Retail range",
    source: "Previously identified local market price report (Nov. 2, 2022)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Tomato",
    market: "Cogon Market",
    price: 90,
    date: "2022-11-02",
    type: "Retail",
    source: "Previously identified local market price report (Nov. 2, 2022)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Tomato",
    market: "Carmen Public Market",
    price: 100,
    date: "2022-11-02",
    type: "Retail",
    source: "Previously identified local market price report (Nov. 2, 2022)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Carrot",
    market: "Cogon Market",
    price: 60,
    date: "2022-11-02",
    type: "Retail",
    source: "Previously identified local market price report (Nov. 2, 2022)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Carrot",
    market: "Carmen Public Market",
    price: 35,
    date: "2022-11-02",
    type: "Retail",
    source: "Previously identified local market price report (Nov. 2, 2022)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Ginger",
    market: "Cogon Market",
    price: 120,
    date: "2026-08-04",
    type: "Retail",
    source:
      "Previously identified DA-10 market monitoring record (Aug. 4, 2026)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Ginger",
    market: "Carmen Public Market",
    price: 140,
    date: "2026-08-04",
    type: "Retail",
    source:
      "Previously identified DA-10 market monitoring record (Aug. 4, 2026)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Ginger",
    market: "Puerto Public Market",
    price: 95,
    date: "2026-08-04",
    type: "Retail",
    source:
      "Previously identified DA-10 market monitoring record (Aug. 4, 2026)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Tomato",
    market: "Cogon Market",
    price: 100,
    date: "2026-08-04",
    type: "Retail",
    source:
      "Previously identified DA-10 market monitoring record (Aug. 4, 2026)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Tomato",
    market: "Carmen Public Market",
    price: 120,
    date: "2026-08-04",
    type: "Retail",
    source:
      "Previously identified DA-10 market monitoring record (Aug. 4, 2026)",
    url: "https://cagayandeoro.da.gov.ph/index.php/price-index/",
  },
  {
    crop: "Eggplant",
    market: "Bulua Public Market",
    price: 30,
    date: "2026-09-22",
    type: "Wholesale / landing",
    source: "Bulua vegetable market price update (Sept. 22, 2026)",
    url: "https://www.findglocal.com/PH/Cagayan-de-Oro/283332674859155/Bulua-vegetable-market-CDO",
  },
  {
    crop: "Ginger",
    market: "Bulua Public Market",
    price: 70,
    date: "2026-09-22",
    type: "Wholesale / landing",
    source: "Bulua vegetable market price update (Sept. 22, 2026)",
    url: "https://www.findglocal.com/PH/Cagayan-de-Oro/283332674859155/Bulua-vegetable-market-CDO",
  },
  {
    crop: "Pechay",
    market: "Bulua Public Market",
    price: 80,
    date: "2026-09-22",
    type: "Wholesale / landing",
    source: "Bulua vegetable market price update (Sept. 22, 2026)",
    url: "https://www.findglocal.com/PH/Cagayan-de-Oro/283332674859155/Bulua-vegetable-market-CDO",
  },
  {
    crop: "Carrot",
    market: "Bulua Public Market",
    price: 70,
    date: "2026-09-22",
    type: "Wholesale / landing",
    source: "Bulua vegetable market price update (Sept. 22, 2026)",
    url: "https://www.findglocal.com/PH/Cagayan-de-Oro/283332674859155/Bulua-vegetable-market-CDO",
  },
  {
    crop: "Corn",
    market: "Bulua Public Market",
    price: 40,
    date: "2026-09-22",
    type: "Wholesale / landing (sweet corn)",
    source: "Bulua vegetable market price update (Sept. 22, 2026)",
    url: "https://www.findglocal.com/PH/Cagayan-de-Oro/283332674859155/Bulua-vegetable-market-CDO",
  },
];
const markets = [
  "Puerto Public Market",
  "Cogon Public Market",
  "Agora Public Market",
  "Bulua Public Market",
  "Carmen Public Market",
];

// TEMPORARY DEMO PRICES FOR CLASS PROJECT / UI TESTING ONLY.
// These are illustrative sample values, NOT verified Bukidnon quotations.
// Replace them with dated DA-10 / PSA / actual market observations before public use.
const temporaryPrices = {
  Mango: { farm: 45, market: 75 },
  Eggplant: { farm: 22, market: 38 },
  Ginger: { farm: 55, market: 85 },
  Pechay: { farm: 28, market: 48 },
  Banana: { farm: 18, market: 32 },
  Tomato: { farm: 35, market: 58 },
  Carrot: { farm: 32, market: 55 },
  Corn: { farm: 16, market: 28 },
  "Sweet Potato": { farm: 20, market: 35 },
  "Bell Pepper": { farm: 48, market: 78 },
  "Bitter Gourd (Ampalaya)": { farm: 30, market: 52 },
  "String Beans": { farm: 25, market: 42 },
  Squash: { farm: 14, market: 25 },
  Okra: { farm: 27, market: 45 },
  Cucumber: { farm: 20, market: 34 },
  Watermelon: { farm: 22, market: 38 },
};
// Create a temporary market-price entry for every crop in each of the five CDO markets.
// Market multipliers are only for demonstrating comparison UI; they are NOT real market differences.
const marketDemoFactors = {
  "Puerto Public Market": 0.97,
  "Cogon Public Market": 1.03,
  "Agora Public Market": 1.0,
  "Bulua Public Market": 0.95,
  "Carmen Public Market": 1.01,
};
const temporaryMarketPrices = markets.flatMap((market) =>
  crops.map((c) => ({
    crop: c.name,
    market,
    price:
      Math.round(
        temporaryPrices[c.name].market * marketDemoFactors[market] * 100,
      ) / 100,
    date: "2026-11-18",
    type: "Temporary demo retail price",
    source: "Illustrative sample only — not an official market quotation",
    url: "",
    isDemo: true,
  })),
);

// Display the name entered during registration across every dashboard page.
if (currentUser) {
  const first = (
    currentUser.firstName ||
    currentUser.username ||
    "Farmer"
  ).trim();
  const last = (currentUser.lastName || "").trim();
  const fullName = `${first} ${last}`.trim();
  const initials =
    [first, last]
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "F";

  const userMini = document.querySelector(".user-mini strong");
  if (userMini) userMini.textContent = `Hello, ${first}!`;

  // Update sidebar, topbar, and profile avatars (e.g. Jasten Daguan -> JD).
  document.querySelectorAll(".avatar").forEach((avatar) => {
    avatar.textContent = initials;
    avatar.setAttribute("aria-label", `${fullName} initials`);
  });

  const profileName = document.querySelector(".profile-panel h2");
  const profileEmail = document.querySelector(
    ".profile-panel .bi-envelope",
  )?.parentElement;
  if (profileName) profileName.textContent = fullName;
  if (profileEmail)
    profileEmail.innerHTML = `<i class="bi bi-envelope me-2"></i>${currentUser.email || ""}`;
}

// Products: do not show fabricated market prices.
const productCards = document.getElementById("productCards");
if (productCards)
  productCards.innerHTML = crops
    .map(
      (c) => `
  <div class="col-6 col-md-4 col-xl-3"><article class="product-card h-100 crop-select-card" data-crop="${c.name}" role="button" tabindex="0" aria-label="Compare ${c.name} prices">
    <div class="crop-emoji">${cropVisual(c)}</div><h3>${c.name}</h3><p>Published price records</p>
    <strong>View market comparison</strong><div class="mt-2"><span class="mini-tag">${c.tag}</span></div>
  </article></div>`,
    )
    .join("");
const topSellingCards = document.getElementById("topSellingCards");
if (topSellingCards)
  topSellingCards.innerHTML = crops
    .slice(0, 4)
    .map(
      (c, i) => `
  <div class="col-sm-6 col-xl-3"><article class="product-card h-100 crop-select-card" data-crop="${c.name}" role="button" tabindex="0" aria-label="Compare ${c.name} prices"><div class="crop-emoji">${cropVisual(c)}</div>
  <span class="mini-tag">Crop ${i + 1}</span><h3 class="mt-3">${c.name}</h3><p>Price ranking unavailable</p><strong>View published records</strong></article></div>`,
    )
    .join("");
// Home page: show only four featured products and a sourced farm/market price table.
const homeFeaturedProducts = document.getElementById("homeFeaturedProducts");
const homePriceRows = document.getElementById("homePriceRows");
const homeFeaturedNames = ["Ginger", "Tomato", "Eggplant", "Pechay"];
if (homeFeaturedProducts) {
  homeFeaturedProducts.innerHTML = homeFeaturedNames
    .map((name, index) => {
      const crop = crops.find((item) => item.name === name);
      return `<div class="col-6 col-xl-3"><article class="product-card home-featured-card h-100 crop-select-card" data-crop="${crop.name}" role="button" tabindex="0" aria-label="View ${crop.name} prices">
      <div class="crop-emoji">${cropVisual(crop)}</div><span class="mini-tag">Featured ${index + 1}</span><h3 class="mt-2">${crop.name}</h3>
      <p>View available price records</p><strong>Compare prices <i class="bi bi-arrow-right"></i></strong>
    </article></div>`;
    })
    .join("");
}
if (homePriceRows) {
  homePriceRows.innerHTML = homeFeaturedNames
    .map((name) => {
      const values = temporaryPrices[name];
      return `<tr><td><strong>${name}</strong></td>
      <td><strong>${peso(values.farm)}/kg</strong><small class="d-block text-warning">Temporary demo</small></td>
      <td><strong class="home-market-price">${peso(values.market)}/kg</strong><small class="d-block text-warning">Temporary demo</small></td>
      <td>CDO sample markets</td><td>Nov 18, 2026<small class="d-block text-warning">For testing only</small></td></tr>`;
    })
    .join("");
}

const priceRows = document.getElementById("priceRows");
if (priceRows)
  priceRows.innerHTML = crops
    .map((c) => {
      const v = temporaryPrices[c.name];
      return `<tr><td><strong>${c.name}</strong></td><td><strong>${peso(v.farm)}/kg</strong><small class="d-block text-warning">Temporary demo</small></td><td><strong>${peso(v.market)}/kg</strong><small class="d-block text-warning">Temporary demo</small></td><td>${peso(v.market - v.farm)}/kg<small class="d-block text-warning">Sample difference</small></td></tr>`;
    })
    .join("");

// Multi-page navigation. Each dashboard section lives in its own file under /pages.
const pageNames = {
  home: "Home",
  "top-selling": "Top-selling items",
  products: "Available products",
  prices: "Crop prices",
  "market-comparison": "Market Comparison",
  history: "Price history",
  calculator: "Earnings calculator",
  profile: "User profile",
};
const currentPage =
  location.pathname.split("/").pop().replace(".html", "") || "home";
document.querySelectorAll(".side-nav a").forEach((link) => {
  const target = link.dataset.page || "home";
  link.classList.toggle("active", target === currentPage);
});
const title = document.getElementById("pageTitle");
if (title) title.textContent = pageNames[currentPage] || "Home";
document
  .getElementById("menuToggle")
  ?.addEventListener("click", () =>
    document.getElementById("sidebar")?.classList.toggle("show"),
  );

// Market comparison
const cropFilter = document.getElementById("marketCropFilter");
if (cropFilter && new URLSearchParams(location.search).has("crop"))
  cropFilter.value = new URLSearchParams(location.search).get("crop");
const locationFilter = document.getElementById("marketLocationFilter");
const marketSearch = document.getElementById("marketSearch");
const marketRows = document.getElementById("marketPriceRows");
const summaryCards = document.getElementById("marketSummaryCards");
const selectedCropTitle = document.getElementById("selectedCropTitle");
const selectedCropDifference = document.getElementById(
  "selectedCropDifference",
);
const cropDifferenceRows = document.getElementById("cropDifferenceRows");
const dateLabel = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
function renderMarketComparison() {
  if (!marketRows) return;
  const crop = cropFilter?.value || "all",
    market = locationFilter?.value || "all",
    q = (marketSearch?.value || "").trim().toLowerCase();
  const allPriceRecords = [...marketPrices, ...temporaryMarketPrices];
  const filtered = allPriceRecords.filter(
    (r) =>
      (crop === "all" || r.crop === crop) &&
      (market === "all" || r.market === market) &&
      (!q || `${r.crop} ${r.market} ${r.source}`.toLowerCase().includes(q)),
  );
  const missingCount = Math.max(
    0,
    crops.length * markets.length - filtered.length,
  );
  if (selectedCropTitle)
    selectedCropTitle.textContent = crop === "all" ? "All crops" : crop;
  if (selectedCropDifference)
    selectedCropDifference.textContent =
      crop === "all"
        ? "Choose a crop card or use the crop filter to compare temporary prices across the five CDO markets."
        : "These are temporary demonstration prices for the five CDO markets, not verified quotations.";
  if (cropDifferenceRows) {
    const focus = filtered.filter(
      (r) => crop !== "all" && typeof r.price === "number",
    );
    const groups = {};
    focus.forEach((r) => {
      const key = `${r.date}|${r.type}`;
      (groups[key] ||= []).push(r);
    });
    const comparable = Object.entries(groups).filter(
      ([key, rows]) => rows.length >= 2,
    );
    const differenceRows = comparable.map(([key, rows]) => {
      const sorted = [...rows].sort((a, b) => a.price - b.price);
      const low = sorted[0],
        high = sorted[sorted.length - 1];
      return `<tr><td>${rows.map((r) => r.market).join(" vs ")}</td><td><strong>${peso(low.price)}</strong> <small>${low.market}</small></td><td><strong>${peso(high.price)}</strong> <small>${high.market}</small></td><td><strong class="text-success">${peso(high.price - low.price)}</strong></td><td>${dateLabel(low.date)}<br><small>${low.type}</small></td></tr>`;
    });
    cropDifferenceRows.innerHTML = differenceRows.length
      ? differenceRows.join("")
      : `<tr><td colspan="5" class="text-secondary">No directly comparable published prices for ${crop === "all" ? "this selection" : crop}. Records with different dates or price types are not compared.</td></tr>`;
  }
  summaryCards.innerHTML = `<div class="col-6 col-xl-3"><div class="market-summary-card"><strong>${filtered.length}</strong><span>Published price records shown</span></div></div>
  <div class="col-6 col-xl-3"><div class="market-summary-card"><strong>${markets.length}</strong><span>Market locations available</span></div></div>
  <div class="col-6 col-xl-3"><div class="market-summary-card"><strong>${new Set(filtered.map((r) => r.crop)).size}</strong><span>Crops with records in this view</span></div></div>
  <div class="col-6 col-xl-3"><div class="market-summary-card"><strong>${missingCount}</strong><span>Unreported crop/market combinations in this view</span></div></div>`;
  const rows = filtered.map(
    (r) =>
      `<tr><td><strong>${r.crop}</strong></td><td>${r.market}</td><td><strong>${typeof r.price === "number" ? peso(r.price) : `₱${r.price}`}/kg</strong></td><td><span class="badge text-bg-light border">${r.type}</span></td><td>${dateLabel(r.date)}</td><td>${r.isDemo ? `<span class="text-warning">${r.source}</span>` : `<a class="market-source-link" href="${r.url}" target="_blank" rel="noopener noreferrer">${r.source}</a>`}</td><td><span class="badge ${r.isDemo ? "text-bg-warning" : "text-bg-secondary"}">${r.isDemo ? "Temporary demo" : "Historical"}</span></td></tr>`,
  );
  marketRows.innerHTML = rows.length
    ? rows.join("")
    : `<tr><td colspan="7" class="text-center text-secondary py-4">No published records match your search.</td></tr>`;
}
[cropFilter, locationFilter].forEach((el) =>
  el?.addEventListener("change", renderMarketComparison),
);
marketSearch?.addEventListener("input", renderMarketComparison);
renderMarketComparison();

// Clicking any crop card opens Market Comparison with that crop selected.
function openCropComparison(cropName) {
  const target =
    ROOT + "pages/market-comparison.html?crop=" + encodeURIComponent(cropName);
  window.location.href = target;
}
document.querySelectorAll(".crop-select-card").forEach((card) => {
  card.addEventListener("click", () => openCropComparison(card.dataset.crop));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openCropComparison(card.dataset.crop);
    }
  });
});

renderMarketComparison();

// Earnings calculator market selector: show only published records for the chosen market.
const calculatorMarket = document.getElementById("calculatorMarket");
const calculatorMarketProducts = document.getElementById(
  "calculatorMarketProducts",
);
function renderCalculatorMarketProducts() {
  if (!calculatorMarketProducts) return;
  const market = calculatorMarket?.value || "";
  if (!market) {
    calculatorMarketProducts.innerHTML = `<h2 class="h6 mb-2">Market products and published prices</h2><p class="small text-secondary mb-0">Choose a market to see its available crop prices. Select a listed price to use it in the calculator.</p>`;
    return;
  }
  const records = marketPrices.filter((record) => record.market === market);
  const rows = records.map((record) => {
    const numeric = typeof record.price === "number";
    return `<tr>
      <td><strong>${record.crop}</strong></td>
      <td>${numeric ? `${peso(record.price)}/kg` : `₱${record.price}/kg`}</td>
      <td><small>${record.type}</small></td>
      <td><small>${dateLabel(record.date)}</small></td>
      <td>${
        numeric
          ? `<button type="button" class="btn btn-sm btn-outline-success use-market-price" data-crop="${record.crop}" data-price="${record.price}">Use price</button>`
          : `<span class="text-secondary small">Enter numeric price manually</span>`
      }</td>
    </tr>`;
  });
  const rowsHtml = rows.length
    ? rows.join("")
    : `<tr><td colspan="5" class="text-secondary">No verified published crop prices are available for ${market}.</td></tr>`;
  calculatorMarketProducts.innerHTML = `<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
    <h2 class="h6 mb-0">${market} – available crop prices</h2><span class="badge text-bg-secondary">${records.length} published records</span>
  </div>
  <p class="small text-secondary">Historical published records only. Prices retain their original date and price type; missing crops are not estimated.</p>
  <div class="table-responsive"><table class="table table-sm table-hover align-middle mb-0">
    <thead><tr><th>Crop</th><th>Price</th><th>Price type</th><th>Date</th><th>Calculator</th></tr></thead>
    <tbody>${rowsHtml}</tbody>
  </table></div>
  <p class="small text-secondary mt-2 mb-0">Source links are available in the Market Comparison page.</p>`;
  calculatorMarketProducts
    .querySelectorAll(".use-market-price")
    .forEach((button) => {
      button.addEventListener("click", () => {
        const cropSelect = document.getElementById("cropSelect");
        const priceInput = document.getElementById("sellingPrice");
        if (cropSelect) cropSelect.value = button.dataset.crop;
        if (priceInput) priceInput.value = button.dataset.price;
        document.getElementById("earningsResult").textContent =
          `${button.dataset.crop} price from ${market} selected. Enter quantity and calculate earnings.`;
      });
    });
}
calculatorMarket?.addEventListener("change", renderCalculatorMarketProducts);
renderCalculatorMarketProducts();

// Earnings calculator: price is entered by user from a selected source record.
document.getElementById("earningsForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const quantity = Number(document.getElementById("quantity").value);
  const price = Number(document.getElementById("sellingPrice").value);
  const crop = document.getElementById("cropSelect").value;
  const result = document.getElementById("earningsResult");
  if (!(quantity > 0) || !(price > 0)) {
    result.textContent = "Enter a valid quantity and a verified selling price.";
    return;
  }
  result.innerHTML = `Estimated gross earnings for ${crop}<strong>${peso(price * quantity)}</strong><span>${quantity} kg × ${peso(price)} per kg. This is an estimate before expenses; use a price verified for your chosen market and date.</span>`;
});

document.querySelector(".logout")?.addEventListener("click", (event) => {
  event.preventDefault();
  localStorage.removeItem("farmwiseCurrentUser");
  window.location.href = `${ROOT}login.html`;
});
