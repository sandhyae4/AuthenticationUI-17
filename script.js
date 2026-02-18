/* USERS & CART */
const users = JSON.parse(localStorage.getItem("users")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* PRODUCTS – DIRECT, FIXED IMAGE FILES */
const products = [

/* ELECTRONICS */
{
  id: 1,
  name: "Smartphone",
  price: 15000,
  category: "electronics",
  image: "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg"
},
{
  id: 2,
  name: "Headphones",
  price: 2000,
  category: "electronics",
  image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg"
},
{
  id: 3,
  name: "Smartwatch",
  price: 4000,
  category: "electronics",
  image: "https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg"
},
{
  id: 4,
  name: "Bluetooth Speaker",
  price: 3000,
  category: "electronics",
  image: "https://images.pexels.com/photos/63703/pexels-photo-63703.jpeg"
},

/* LAPTOPS */
{
  id: 6,
  name: "Dell Laptop",
  price: 55000,
  category: "laptops",
  image: "https://images.pexels.com/photos/18105/pexels-photo.jpg"
},
{
  id: 7,
  name: "HP Laptop",
  price: 52000,
  category: "laptops",
  image: "https://images.pexels.com/photos/7974/pexels-photo.jpg"
},
{
  id: 8,
  name: "MacBook",
  price: 90000,
  category: "laptops",
  image: "https://images.pexels.com/photos/18105/pexels-photo.jpg"
},
{
  id: 9,
  name: "Gaming Laptop",
  price: 75000,
  category: "laptops",
  image: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg"
},
{
  id: 10,
  name: "Office Laptop",
  price: 48000,
  category: "laptops",
  image: "https://images.pexels.com/photos/2047905/pexels-photo-2047905.jpeg"
},

/* GROCERIES – FIXED (NO RANDOM IMAGES) */
{
  id: 11,
  name: "Rice Bag",
  price: 1200,
  category: "groceries",
  image: "https://images.pexels.com/photos/4110255/pexels-photo-4110255.jpeg"
},
{
  id: 12,
  name: "Wheat Flour",
  price: 900,
  category: "groceries",
  image: "https://images.pexels.com/photos/4110257/pexels-photo-4110257.jpeg"
},
{
  id: 14,
  name: "Pulses",
  price: 850,
  category: "groceries",
  image: "https://images.pexels.com/photos/4110261/pexels-photo-4110261.jpeg"
},

/* BOOKS */
{
  id: 16,
  name: "Java Book",
  price: 800,
  category: "books",
  image: "https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg"
},
{
  id: 17,
  name: "Python Book",
  price:900,
  category: "books",
  image: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg"
},
{
  id: 18,
  name: "Web Dev Book",
  price: 1000,
  category: "books",
  image: "https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg"
},
{
  id: 19,
  name: "AI Book",
  price: 1200,
  category: "books",
  image: "https://images.pexels.com/photos/46274/pexels-photo-46274.jpeg"
},
{
  id: 20,
  name: "DSA Book",
  price: 1100,
  category: "books",
  image: "https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg"
},

/* FASHION */
{
  id: 21,
  name: "T-Shirt",
  price: 600,
  category: "fashion",
  image: "https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg"
},
{
  id: 23,
  name: "Shoes",
  price: 2500,
  category: "fashion",
  image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg"
},
{
  id: 24,
  name: "Jacket",
  price: 3200,
  category: "fashion",
  image: "https://images.pexels.com/photos/428338/pexels-photo-428338.jpeg"
},
{
  id: 25,
  name: "Watch",
  price: 4500,
  category: "fashion",
  image: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg"
},

/* FURNITURE */
{
  id: 26,
  name: "Sofa",
  price: 18000,
  category: "furniture",
  image: "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg"
},
{
  id: 27,
  name: "Chair",
  price: 3000,
  category: "furniture",
  image: "https://images.pexels.com/photos/1866144/pexels-photo-1866144.jpeg"
},
{
  id: 28,
  name: "Dining Table",
  price: 22000,
  category: "furniture",
  image: "https://images.pexels.com/photos/1866146/pexels-photo-1866146.jpeg"
},
{
  id: 29,
  name: "Bed",
  price: 35000,
  category: "furniture",
  image: "https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg"
},
];

/* AUTH */
function register() {
  if (!username.value || !password.value) {
    msg.innerText = "Fill all fields";
    return;
  }
  if (users.find(u => u.u === username.value)) {
    msg.innerText = "User exists";
    return;
  }
  users.push({ u: username.value, p: password.value });
  localStorage.setItem("users", JSON.stringify(users));
  msg.innerText = "Registered successfully";
}

function login() {
  const u = users.find(x => x.u === username.value && x.p === password.value);
  if (!u) {
    msg.innerText = "Invalid login";
    return;
  }
  loginPage.classList.add("hidden");
  storePage.classList.remove("hidden");
  loadProducts(products);
  loadCart();
}

function logout() {
  storePage.classList.add("hidden");
  loginPage.classList.remove("hidden");
}

/* PRODUCTS */
function loadProducts(list) {
  productsDiv.innerHTML = "";
  list.forEach(p => {
    productsDiv.innerHTML += `
      <div class="product">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

function filterProducts(cat) {
  if (cat === "all") loadProducts(products);
  else loadProducts(products.filter(p => p.category === cat));
}

/* CART */
function addToCart(id) {
  cart.push(products.find(p => p.id === id));
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function loadCart() {
  cartItems.innerHTML = "";
  cart.forEach((item, i) => {
    cartItems.innerHTML += `
      <div class="cart-item">
        ${item.name} - ₹${item.price}
        <button onclick="removeItem(${i})">×</button>
      </div>
    `;
  });
}

function removeItem(i) {
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

/* INIT */
const productsDiv = document.getElementById("products");
