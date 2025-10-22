let users = [];

// === Загрузка пользователей ===
fetch("users.json")
  .then(response => response.json())
  .then(data => {
    users = data;
    checkLoginState();
  })
  .catch(err => console.error("Ошибка загрузки:", err));

function checkLoginState() {
  const loggedUser = localStorage.getItem("loggedUser");
  if (loggedUser) {
    showDashboard(JSON.parse(loggedUser));
  }
}

const loginForm = document.getElementById("login-form");
const loginContainer = document.getElementById("login-container");
const dashboardContainer = document.getElementById("dashboard-container");
const errorMessage = document.getElementById("error-message");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    localStorage.setItem("loggedUser", JSON.stringify(user));
    showDashboard(user);
  } else {
    errorMessage.textContent = "❌ Неверный логин или пароль";
  }
});

function showDashboard(user) {
  loginContainer.style.display = "none";
  dashboardContainer.style.display = "block";

  const userInfo = document.getElementById("user-info");
  userInfo.innerHTML = `
    <h2>Добро пожаловать, ${user.name}!</h2>
    <p><strong>Email:</strong> ${user.email}</p>
  `;

  renderProducts();
  renderCart();
}

// === Список товаров ===
const products = [
  { name: "Цемент М-500", price: 2500 },
  { name: "Кирпич строительный", price: 120 },
  { name: "Молоток PROLine", price: 1800 },
  { name: "Шурупы (100 шт.)", price: 950 },
  { name: "Лопата универсальная", price: 2100 },
  { name: "Перчатки рабочие", price: 600 }
];

// === Отображение товаров ===
function renderProducts() {
  const productsContainer = document.getElementById("products");
  productsContainer.innerHTML = "";

  products.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <h3>${item.name}</h3>
      <p>Цена: ${item.price} ₸</p>
      <button onclick="addToCart('${item.name}', ${item.price})">Добавить в корзину</button>
    `;
    productsContainer.appendChild(card);
  });
}

// === Добавление в корзину ===
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// === Отображение корзины ===
function renderCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartContainer = document.getElementById("cart-container");

  if (!cartContainer) {
    const newCartDiv = document.createElement("div");
    newCartDiv.id = "cart-container";
    newCartDiv.style.marginTop = "30px";
    newCartDiv.style.background = "rgba(255,255,255,0.1)";
    newCartDiv.style.padding = "15px";
    newCartDiv.style.borderRadius = "10px";
    dashboardContainer.appendChild(newCartDiv);
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>🛒 Корзина пуста</p>";
  } else {
    cartContainer.innerHTML = `
      <h3>🛒 Корзина:</h3>
      <ul style="list-style:none; padding:0;">
        ${cart.map(item => `<li>• ${item.name} — ${item.price} ₸</li>`).join("")}
      </ul>
      <p><strong>Итого:</strong> ${total} ₸</p>
      <button onclick="clearCart()" style="margin-top:10px;">Очистить корзину</button>
    `;
  }
}

// === Очистить корзину ===
function clearCart() {
  localStorage.removeItem("cart");
  renderCart();
}

// === Выйти ===
document.getElementById("logout-btn").addEventListener("click", () => {
  localStorage.removeItem("loggedUser");
  localStorage.removeItem("cart");
  dashboardContainer.style.display = "none";
  loginContainer.style.display = "block";
  loginForm.reset();
});