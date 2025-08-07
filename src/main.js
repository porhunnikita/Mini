import { renderUserView } from './components/UserView.js';
import { renderAdminLogin } from './components/AdminLogin.js';

const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

const userId = tg.initDataUnsafe?.user?.id || null;

if (userId) {
  renderUserView();
} else {
  renderAdminLogin();
}
