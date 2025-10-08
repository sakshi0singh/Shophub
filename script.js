// Product Data
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 79.99,
    image: "🎧",
    description:
      "High-quality wireless headphones with noise cancellation and premium sound.",
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    price: 199.99,
    image: "⌚",
    description:
      "Feature-rich smartwatch with fitness tracking and notifications.",
  },
  {
    id: 3,
    name: "Laptop Backpack",
    category: "Accessories",
    price: 49.99,
    image: "🎒",
    description:
      "Durable laptop backpack with multiple compartments and water resistance.",
  },
  {
    id: 4,
    name: "Coffee Maker",
    category: "Home",
    price: 89.99,
    image: "☕",
    description:
      "Programmable coffee maker with thermal carafe and auto-brew feature.",
  },
  {
    id: 5,
    name: "Running Shoes",
    category: "Fashion",
    price: 119.99,
    image: "👟",
    description:
      "Comfortable running shoes with excellent cushioning and support.",
  },
  {
    id: 6,
    name: "Desk Lamp",
    category: "Home",
    price: 34.99,
    image: "💡",
    description:
      "LED desk lamp with adjustable brightness and USB charging port.",
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 59.99,
    image: "🔊",
    description:
      "Portable Bluetooth speaker with 360° sound and long battery life.",
  },
  {
    id: 8,
    name: "Yoga Mat",
    category: "Sports",
    price: 29.99,
    image: "🧘",
    description:
      "Non-slip yoga mat with extra cushioning for comfortable practice.",
  },
  {
    id: 9,
    name: "Sunglasses",
    category: "Fashion",
    price: 149.99,
    image: "🕶️",
    description: "Stylish polarized sunglasses with UV protection.",
  },
  {
    id: 10,
    name: "Water Bottle",
    category: "Sports",
    price: 24.99,
    image: "💧",
    description:
      "Insulated stainless steel water bottle keeps drinks cold for 24 hours.",
  },
  {
    id: 11,
    name: "Notebook Set",
    category: "Stationery",
    price: 19.99,
    image: "📓",
    description:
      "Premium notebook set with dotted pages for bullet journaling.",
  },
  {
    id: 12,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 39.99,
    image: "🖱️",
    description:
      "Ergonomic wireless mouse with precision tracking and long battery life.",
  },
];

// Categories
const categories = [
  { name: "Electronics", icon: "💻" },
  { name: "Fashion", icon: "👕" },
  { name: "Home", icon: "🏠" },
  { name: "Sports", icon: "⚽" },
  { name: "Stationery", icon: "✏️" },
  { name: "Accessories", icon: "👜" },
];

// Cart state
let cart = [];
let currentPage = "home";
let filteredProducts = [...products];

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  loadCart();
  renderCategories();
  renderFeaturedProducts();
  renderAllProducts();
  setupEventListeners();
  updateCartCount();
});

// Setup Event Listeners
function setupEventListeners() {
  // Navigation
  document.querySelectorAll("[data-page]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const page = e.target.getAttribute("data-page");
      navigateTo(page);
    });
  });

  // Cart Modal
  document.getElementById("cartBtn").addEventListener("click", openCart);
  document.getElementById("closeCart").addEventListener("click", closeCart);
  document.getElementById("clearCart").addEventListener("click", clearCart);
  document.getElementById("checkoutBtn").addEventListener("click", checkout);

  // Product Modal
  document
    .getElementById("closeProduct")
    .addEventListener("click", closeProductModal);

  // Search
  document.getElementById("searchBtn").addEventListener("click", handleSearch);
  document.getElementById("searchInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleSearch();
  });

  // Filters
  document
    .getElementById("categoryFilter")
    .addEventListener("change", applyFilters);
  document
    .getElementById("sortFilter")
    .addEventListener("change", applyFilters);

  // Close modal on outside click
  document.getElementById("cartModal").addEventListener("click", (e) => {
    if (e.target.id === "cartModal") closeCart();
  });
  document.getElementById("productModal").addEventListener("click", (e) => {
    if (e.target.id === "productModal") closeProductModal();
  });
}

// Navigation
function navigateTo(page) {
  currentPage = page;
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));
  document.getElementById(`${page}Page`).classList.add("active");
  window.scrollTo(0, 0);
}

// Render Categories
function renderCategories() {
  const grid = document.getElementById("categoriesGrid");
  const categoryFilter = document.getElementById("categoryFilter");

  grid.innerHTML = categories
    .map(
      (cat) => `
        <div class="category-card" data-category="${cat.name}">
            <div class="icon">${cat.icon}</div>
            <h4>${cat.name}</h4>
        </div>
    `
    )
    .join("");

  categoryFilter.innerHTML =
    '<option value="all">All Categories</option>' +
    categories
      .map((cat) => `<option value="${cat.name}">${cat.name}</option>`)
      .join("");

  // Add click handlers
  document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      const category = e.currentTarget.getAttribute("data-category");
      document.getElementById("categoryFilter").value = category;
      navigateTo("products");
      applyFilters();
    });
  });
}

// Render Featured Products
function renderFeaturedProducts() {
  const grid = document.getElementById("featuredProducts");
  const featured = products.slice(0, 6);
  grid.innerHTML = renderProductCards(featured);
}

// Render All Products
function renderAllProducts() {
  const grid = document.getElementById("allProducts");
  grid.innerHTML = renderProductCards(filteredProducts);
}

// Render Product Cards
function renderProductCards(productList) {
  if (productList.length === 0) {
    return '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--gray);">No products found</p>';
  }

  return productList
    .map(
      (product) => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-category">${product.category}</div>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(
                      2
                    )}</span>
                    <button class="add-to-cart-btn" data-id="${
                      product.id
                    }">Add to Cart</button>
                </div>
            </div>
        </div>
    `
    )
    .join("");
}

// Add event delegation for dynamically created elements
document.addEventListener("click", (e) => {
  // Add to cart buttons
  if (e.target.classList.contains("add-to-cart-btn")) {
    const productId = parseInt(e.target.getAttribute("data-id"));
    addToCart(productId);
  }

  // Product cards (open detail modal)
  if (
    e.target.closest(".product-card") &&
    !e.target.classList.contains("add-to-cart-btn")
  ) {
    const productId = parseInt(
      e.target.closest(".product-card").getAttribute("data-id")
    );
    openProductModal(productId);
  }

  // Quantity buttons
  if (e.target.classList.contains("qty-btn")) {
    const productId = parseInt(e.target.getAttribute("data-id"));
    const action = e.target.getAttribute("data-action");
    updateQuantity(productId, action);
  }

  // Remove from cart
  if (e.target.classList.contains("remove-btn")) {
    const productId = parseInt(e.target.getAttribute("data-id"));
    removeFromCart(productId);
  }
});

// Search Functionality
function handleSearch() {
  const query = document
    .getElementById("searchInput")
    .value.toLowerCase()
    .trim();

  if (!query) {
    filteredProducts = [...products];
  } else {
    filteredProducts = products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
  }

  navigateTo("products");
  renderAllProducts();

  if (filteredProducts.length === 0) {
    showToast("No products found matching your search", "error");
  }
}

// Apply Filters
function applyFilters() {
  const category = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortFilter").value;

  // Filter by category
  if (category === "all") {
    filteredProducts = [...products];
  } else {
    filteredProducts = products.filter((p) => p.category === category);
  }

  // Sort products
  switch (sort) {
    case "price-low":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case "name":
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }

  renderAllProducts();
}

// Cart Functions
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartCount();
  showToast(`${product.name} added to cart!`, "success");
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  updateCartCount();
  renderCart();
  showToast("Item removed from cart", "success");
}

function updateQuantity(productId, action) {
  const item = cart.find((item) => item.id === productId);

  if (action === "increase") {
    item.quantity++;
  } else if (action === "decrease") {
    if (item.quantity > 1) {
      item.quantity--;
    } else {
      removeFromCart(productId);
      return;
    }
  }

  saveCart();
  updateCartCount();
  renderCart();
}

function clearCart() {
  if (cart.length === 0) {
    showToast("Cart is already empty", "error");
    return;
  }

  if (confirm("Are you sure you want to clear the cart?")) {
    cart = [];
    saveCart();
    updateCartCount();
    renderCart();
    showToast("Cart cleared", "success");
  }
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCount").textContent = count;
}

function calculateTotal() {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return { subtotal, tax, total };
}

// Render Cart
function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const { subtotal, tax, total } = calculateTotal();

  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
    document.getElementById("checkoutBtn").disabled = true;
  } else {
    document.getElementById("checkoutBtn").disabled = false;
    cartItems.innerHTML = cart
      .map(
        (item) => `
            <div class="cart-item">
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-actions">
                    <button class="qty-btn" data-id="${
                      item.id
                    }" data-action="decrease">-</button>
                    <span class="qty-display">${item.quantity}</span>
                    <button class="qty-btn" data-id="${
                      item.id
                    }" data-action="increase">+</button>
                    <button class="remove-btn" data-id="${
                      item.id
                    }">Remove</button>
                </div>
            </div>
        `
      )
      .join("");
  }

  document.getElementById("subtotal").textContent = `${subtotal.toFixed(2)}`;
  document.getElementById("tax").textContent = `${tax.toFixed(2)}`;
  document.getElementById("total").textContent = `${total.toFixed(2)}`;
}

// Cart Modal
function openCart() {
  renderCart();
  document.getElementById("cartModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("cartModal").classList.remove("active");
  document.body.style.overflow = "auto";
}

// Product Detail Modal
function openProductModal(productId) {
  const product = products.find((p) => p.id === productId);
  const modal = document.getElementById("productModal");
  const detail = document.getElementById("productDetail");

  detail.innerHTML = `
        <div class="product-detail-image">${product.image}</div>
        <div class="product-detail-info">
            <h2>${product.name}</h2>
            <div class="product-detail-category">${product.category}</div>
            <div class="product-detail-price">${product.price.toFixed(2)}</div>
            <p class="product-detail-description">${product.description}</p>
            <div class="product-detail-actions">
                <button class="btn btn-primary add-to-cart-btn" data-id="${
                  product.id
                }">Add to Cart</button>
            </div>
        </div>
    `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  document.getElementById("productModal").classList.remove("active");
  document.body.style.overflow = "auto";
}

// Checkout
function checkout() {
  if (cart.length === 0) {
    showToast("Your cart is empty", "error");
    return;
  }

  const { total } = calculateTotal();
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (
    confirm(
      `Proceed to checkout?\n\nTotal: ${total.toFixed(2)}\nItems: ${itemCount}`
    )
  ) {
    showToast(
      "Order placed successfully! Thank you for shopping with us.",
      "success"
    );
    cart = [];
    saveCart();
    updateCartCount();
    closeCart();

    // Navigate to home after checkout
    setTimeout(() => {
      navigateTo("home");
    }, 2000);
  }
}

// Toast Notification
function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = `toast ${type} show`;

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Local Storage Functions
function saveCart() {
  const cartData = JSON.stringify(cart);
  try {
    // Store in memory as a fallback
    window.cartData = cartData;
  } catch (e) {
    console.log("Storage not available, using in-memory storage");
  }
}

function loadCart() {
  try {
    // Load from memory
    const cartData = window.cartData;
    if (cartData) {
      cart = JSON.parse(cartData);
    }
  } catch (e) {
    console.log("Could not load cart");
    cart = [];
  }
}
