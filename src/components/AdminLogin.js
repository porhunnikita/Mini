export function renderAdminLogin() {
  document.getElementById('app').innerHTML = `
    <h2>Вход в админ-панель</h2>
    <input type="text" placeholder="Логин" /><br/>
    <input type="password" placeholder="Пароль" /><br/>
    <button onclick="alert('Проверка логина')">Войти</button>
  `;
}
