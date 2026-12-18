import { createRoot, hydrateRoot } from 'react-dom/client';
import './i18n/config';
import App from './app/App';
import './styles/index.css';
import { initAnalytics } from './app/analytics';

initAnalytics();

const root = document.getElementById('root')!;
const path = location.pathname.replace(/\/$/, '') || '/';
if (root.dataset.page === path) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
