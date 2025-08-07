export function renderUserView() {
  document.getElementById('app').innerHTML = `
    <h2>Меню кафе «Шаурма»</h2>
    <button onclick="alert('Здесь будет меню')">Посмотреть меню</button>
  `;
}
