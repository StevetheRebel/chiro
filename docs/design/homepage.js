const listings = [
  { name: "Seasonal vegetables", vendor: "Market Greens", category: "Groceries & Produce", type: "products", price: "KSh 180 / bundle", distances: [0.8, 1.4] },
  { name: "Drinking water refill", vendor: "Neighbourhood Water Shop", category: "Water & Drinks", type: "products", price: "KSh 120 / 20 L", distances: [1.4, 0.7] },
  { name: "Wash and fold", vendor: "Fresh Fold Laundry", category: "Laundry & Dry Cleaning", type: "services", price: "From KSh 250 / kg", distances: [1.9, 0.9] },
  { name: "Phone repair assessment", vendor: "Town Phone Repairs", category: "Electronics Repair", type: "services", price: "Request a quote", distances: [2.6, 3.4] },
  { name: "USB-C charging cable", vendor: "Town Phone Repairs", category: "Electronics & Accessories", type: "products", price: "KSh 450", distances: [2.6, 3.4] },
  { name: "Fresh bread", vendor: "Corner Bakery", category: "Prepared Food & Bakery", type: "products", price: "KSh 90 / loaf", distances: [3.7, 2.8] },
];
const dialogContent = {
  location: ["Choose your shopping area", "Select a sample neighbourhood to see how nearby listings change."],
  help: ["Help & support", "Get help with an order, a service request or your Chiro account."],
  orders: ["My orders", "After checkout, find your orders and follow updates from preparation to delivery here."],
  account: ["Sign in to Chiro", "Sign in to place an order or return to your order history."],
  cart: ["Your cart is empty", "Browse nearby shops to find products for your next order."],
  tasker: ["What can a tasker help with?", "Ask someone nearby to pick up and deliver a parcel, shop from a list, return an item or run a custom errand."],
  taskerRegistration: ["Become a tasker", "Register your interest in local work such as collecting shop orders, delivering parcels or running everyday errands."],
  seller: ["Sell on Chiro", "Tell Chiro about your business, where you operate and what you offer. Once your application is approved, you can create your listings."],
};
const state = { filter: "all", category: "", query: "", area: 0 };
const results = document.querySelector("#listings");
const status = document.querySelector("#results-status");
const searchField = document.querySelector("#query");
const widen = document.querySelector("#widen");
const locationForm = document.querySelector("#location-form");
const area = document.querySelector("#area");
const filterButtons = document.querySelectorAll(".filters button");
const dialog = document.querySelector("#preview-dialog");

function renderListings() {
  const query = state.query.toLowerCase();
  const matches = listings
    .filter((item) =>
      (state.filter === "all" || state.filter === item.type) &&
      (!state.category || state.category === item.category) &&
      [item.name, item.vendor, item.category].join(" ").toLowerCase().includes(query) &&
      (widen.checked || item.distances[state.area] <= 3)
    )
    .sort((first, second) => first.distances[state.area] - second.distances[state.area]);
  const context = state.query ? ` for “${state.query}”` : state.category ? ` in ${state.category}` : "";
  status.textContent = `${matches.length} sample ${matches.length === 1 ? "listing" : "listings"}${context}`;
  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(!state.category && state.filter === button.dataset.filter));
  });

  results.replaceChildren();
  if (!matches.length) {
    const message = document.createElement("p");
    message.textContent = "No matching sample listings. Try another category, search term or area.";
    results.append(message);
    return;
  }

  matches.forEach((item) => {
    const card = document.createElement("article");
    card.className = "listing";
    card.innerHTML = `<span class="listing-icon"><svg class="icon" aria-hidden="true"><use href="#${item.type === "products" ? "bag" : "tool"}"/></svg></span><h3></h3><p></p><strong></strong>`;
    card.querySelector("h3").textContent = item.name;
    card.querySelector("p").textContent = `${item.vendor} · ${item.distances[state.area]} km`;
    card.querySelector("strong").textContent = item.price;
    results.append(card);
  });
}

document.querySelectorAll("[data-filter], [data-category]").forEach((control) => {
  control.addEventListener("click", () => {
    state.filter = control.dataset.filter || "products";
    state.category = control.dataset.category || "";
    state.query = "";
    searchField.value = "";
    renderListings();
  });
});

document.querySelector(".search").addEventListener("submit", (event) => {
  event.preventDefault();
  state.query = searchField.value.trim();
  state.filter = "all";
  state.category = "";
  renderListings();
  window.location.hash = "discover";
});

widen.addEventListener("change", renderListings);
const browse = document.querySelector(".browse-toggle");
const categories = document.querySelector("#categories");
const grid = document.querySelector(".home-grid");
const compact = window.matchMedia("(max-width: 850px)");
function showCategories(open) {
  categories.hidden = !open;
  grid.classList.toggle("full", !open);
  browse.setAttribute("aria-expanded", String(open));
}
showCategories(!compact.matches);
compact.addEventListener("change", () => showCategories(!compact.matches));
browse.addEventListener("click", () => showCategories(categories.hidden));
categories.addEventListener("click", (event) => {
  if (compact.matches && event.target.closest("a")) {
    showCategories(false);
    document.querySelector("#discover-title").focus({ preventScroll: true });
  }
});

document.querySelectorAll("[data-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.dialog;
    const [title, description] = dialogContent[key];
    document.querySelector("#dialog-title").textContent = title;
    document.querySelector("#dialog-copy").textContent = description;
    locationForm.hidden = key !== "location";
    area.selectedIndex = state.area;
    dialog.showModal();
  });
});
locationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.area = area.selectedIndex;
  document.querySelectorAll("[data-location]").forEach((label) => { label.textContent = area.value; });
  renderListings();
  dialog.close();
});

const theme = document.querySelector(".theme");
theme.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  theme.setAttribute("aria-pressed", String(dark));
});

renderListings();

