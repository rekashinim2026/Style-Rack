// ========================================
// STYLERACK - PRODUCT DATA
// ========================================

const products = [
  {
    id: 1,
    name: "Classic White Shirt",
    price: 899,
    category: "Men",
    image: "images/white shirt.jpg.jpeg"
  },
  {
    id: 2,
    name: "Denim Jacket",
    price: 1999,
    category: "Men",
    image: "images/Denim jacket.jpg.jpeg"
  },
  {
    id: 3,
    name: "Casual Hoodie",
    price: 1299,
    category: "Men",
    image: "images/casual hoodie.jpg.jpeg"
  },
  {
    id: 4,
    name: "Slim Fit Jeans",
    price: 1499,
    category: "Men",
    image: "images/jeans.jpg.jpeg"
  },
  {
    id: 5,
    name: "Floral Summer Dress",
    price: 1599,
    category: "Women",
    image: "images/summer outfit.jpg.jpeg"
  },
  {
    id: 6,
    name: "Elegant Kurti",
    price: 999,
    category: "Women",
    image: "images/kurti.jpg.jpeg"
  },
  {
    id: 7,
    name: "Chic Crop Top",
    price: 699,
    category: "Women",
    image: "images/crop top.jpg.jpeg"
  },
  {
    id: 8,
    name: "Palazzo Pants",
    price: 799,
    category: "Women",
    image: "images/palazzo.jpg.jpeg"
  },
  {
    id: 9,
    name: "Kids Party Frock",
    price: 899,
    category: "Kids",
    image: "images/kids wear.jpg.jpeg"
  }
];

// ========================================
// STATE
// ========================================

let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("styleRackCart")) || [];
  if (!Array.isArray(cart)) cart = [];
} catch {
  cart = [];
}

let currentCategory = "All";
let discount = 0;

// ========================================
// HTML ELEMENTS
// ========================================

const grid = document.getElementById("product-grid");
const cartItemsDiv = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const searchInput = document.getElementById("search");

// ========================================
// DISPLAY PRODUCTS
// ========================================

function renderProducts() {

  const searchText = searchInput.value.toLowerCase().trim();

  grid.innerHTML = "";

  const filteredProducts = products.filter(product =>
    (currentCategory === "All" ||
      product.category === currentCategory) &&
    product.name.toLowerCase().includes(searchText)
  );

  if (filteredProducts.length === 0) {
    grid.innerHTML = "<p>No products found.</p>";
    return;
  }

  filteredProducts.forEach(product => {

    const card = document.createElement("figure");
    card.className = "product-card";

    card.innerHTML = `
      <div class="img-wrap">
        <img
          src="${product.image}"
          alt="${product.name}"
          onerror="this.style.display='none'; this.parentElement.classList.add('image-missing')"
        >
      </div>

      <figcaption>
        <h4>${product.name}</h4>
        <p class="price">₹${product.price}</p>
        <button class="add-btn"
          onclick="addToCart(${product.id})">
          Add to Cart
        </button>
      </figcaption>
    `;

    grid.appendChild(card);
  });
}

// ========================================
// ADD TO CART
// ========================================

function addToCart(id) {

  const item = cart.find(item => item.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({ id: id, qty: 1 });
  }

  updateCart();
}

// ========================================
// CHANGE QUANTITY
// ========================================

function changeQty(id, change) {

  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.qty += change;

  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }

  updateCart();
}

// ========================================
// REMOVE FROM CART
// ========================================

function removeFromCart(id) {

  cart = cart.filter(item => item.id !== id);

  updateCart();
}

// ========================================
// UPDATE CART
// ========================================

function updateCart() {

  localStorage.setItem("styleRackCart", JSON.stringify(cart));

  cartItemsDiv.innerHTML = "";

  let subtotal = 0;
  let count = 0;

  if (cart.length === 0) {
    cartItemsDiv.innerHTML =
      '<p class="empty">Your cart is empty</p>';
  }

  cart.forEach(item => {

    const product = products.find(p => p.id === item.id);

    if (!product) return;

    subtotal += product.price * item.qty;
    count += item.qty;

    const row = document.createElement("div");
    row.className = "cart-item";

    row.innerHTML = `
      <span class="ci-name">${product.name}</span>

      <div class="qty">
        <button onclick="changeQty(${product.id}, -1)">-</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${product.id}, 1)">+</button>
      </div>

      <span class="ci-price">
        ₹${product.price * item.qty}
      </span>

      <button class="remove-btn"
        onclick="removeFromCart(${product.id})">
        ✕
      </button>
    `;

    cartItemsDiv.appendChild(row);
  });

  const total = subtotal * (1 - discount);

  cartTotal.textContent = Math.round(total);
  cartCount.textContent = count;
}

// ========================================
// CATEGORY FILTERS
// ========================================

document.querySelectorAll(".filter-btn").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll(".filter-btn")
      .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    currentCategory = button.dataset.cat;

    renderProducts();
  });
});

// ========================================
// SEARCH
// ========================================

searchInput.addEventListener("input", renderProducts);

// ========================================
// COUPON
// ========================================

document.getElementById("apply-coupon")
  .addEventListener("click", () => {

    const code = document.getElementById("coupon")
      .value.trim().toUpperCase();

    const msg = document.getElementById("coupon-msg");

    if (code === "STYLE10") {

      discount = 0.10;

      msg.textContent = "10% discount applied!";
      msg.style.color = "green";

    } else {

      discount = 0;

      msg.textContent = "Invalid coupon code.";
      msg.style.color = "red";
    }

    updateCart();
  });

// ========================================
// CHECKOUT
// ========================================

document.getElementById("checkout-btn")
  .addEventListener("click", () => {

    const msg = document.getElementById("order-msg");

    if (cart.length === 0) {

      msg.textContent = "Please add products to your cart first.";
      msg.style.color = "red";

      return;
    }

    msg.textContent =
      "Order placed! Total: ₹" + cartTotal.textContent;

    msg.style.color = "green";

    cart = [];
    discount = 0;

    updateCart();
  });

// ========================================
// START WEBSITE
// ========================================

renderProducts();
updateCart();