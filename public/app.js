// Simple client‑side application logic for the Telegram mini‑app.

// Initialize Telegram WebApp interface. The ready() call tells Telegram
// that the app is ready for user interaction. expand() requests the app
// to fill as much of the available height as possible.
const tg = window.Telegram.WebApp;
if (tg && typeof tg.ready === 'function') {
  tg.ready();
  tg.expand();
}

// Determine whether we are in user or admin mode based on Telegram user
// data. In a real application, you would implement proper authentication
// and authorization. Here we simply check if a user ID is present. If
// present, we render the user view. Otherwise we show the admin login.
const user = tg?.initDataUnsafe?.user;

if (user) {
  renderUserView();
} else {
  renderAdminLogin();
}

/**
 * Render the user interface that displays the menu. Users can click a
 * button to fetch and display the dishes from the backend API. This
 * example keeps the UI simple; you can extend it with categories,
 * filters, a cart and more.
 */
function renderUserView() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <h2>Меню кафе «Шаурма»</h2>
    <button id="show-menu-btn">Посмотреть меню</button>
    <div id="menu-container"></div>
  `;
  document
    .getElementById('show-menu-btn')
    .addEventListener('click', loadMenu);
}

/**
 * Fetch the list of dishes from the API and render them as cards. Each
 * card displays an image, name, description and price. If fetching
 * fails, an error message is shown instead.
 */
async function loadMenu() {
  const container = document.getElementById('menu-container');
  container.innerHTML = '<p>Загрузка меню...</p>';
  try {
    const res = await fetch('/api/menu');
    if (!res.ok) throw new Error('Ошибка загрузки меню');
    const dishes = await res.json();
    if (!Array.isArray(dishes) || dishes.length === 0) {
      container.innerHTML = '<p>Меню пусто</p>';
      return;
    }
    container.innerHTML = '';
    dishes.forEach((dish) => {
      const card = document.createElement('div');
      card.className = 'dish-card';
      card.innerHTML = `
        <img src="${dish.image || '/images/placeholder.png'}" alt="${dish.name}" />
        <div class="dish-card-content">
          <h3>${dish.name}</h3>
          <p>${dish.description || ''}</p>
          <strong>Цена: ${dish.price}</strong>
        </div>
      `;
      container.appendChild(card);
    });
  } catch (err) {
    container.innerHTML = `<p class="error">${err.message}</p>`;
  }
}

/**
 * Render a simple admin login form. On successful login, the admin
 * panel view is displayed. For demonstration, the credentials are
 * hardcoded; replace them with secure authentication in production.
 */
function renderAdminLogin() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <h2>Вход в админ‑панель</h2>
    <form id="login-form">
      <input type="text" id="login-username" placeholder="Логин" required style="width:100%;padding:8px;margin-bottom:8px;" /><br />
      <input type="password" id="login-password" placeholder="Пароль" required style="width:100%;padding:8px;margin-bottom:8px;" /><br />
      <button type="submit">Войти</button>
    </form>
    <div id="login-error" class="error"></div>
  `;
  document
    .getElementById('login-form')
    .addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('login-username').value;
      const password = document.getElementById('login-password').value;
      if (username === 'admin' && password === 'password') {
        renderAdminPanel();
      } else {
        document.getElementById('login-error').textContent =
          'Неверный логин или пароль';
      }
    });
}

/**
 * Render a placeholder admin panel. This can be expanded to include
 * managing dishes, categories, discounts and other settings. Use
 * separate routes in your API to handle CRUD operations for admins.
 */
function renderAdminPanel() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <h2>Админ‑панель</h2>
    <p>Здесь будет управление меню, категориями, скидками и настройками.</p>
    <button id="logout-btn">Выйти</button>
  `;
  document.getElementById('logout-btn').addEventListener('click', () => {
    // On logout, simply reload the page to show the login form again.
    location.reload();
  });
}