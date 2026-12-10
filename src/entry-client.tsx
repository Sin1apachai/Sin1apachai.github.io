import { hydrateRoot, createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './app/App';
import './styles/global.css';
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';
try {
  const rootPath = `${basename === '/' ? '' : basename}/`;
  if (window.location.pathname === rootPath && localStorage.getItem('hall-language') === 'th')
    window.location.replace(`${rootPath}th/`);
} catch {
  /* Browsing with storage disabled is supported. */
}
const root = document.getElementById('root')!;
const app = (
  <BrowserRouter basename={basename}>
    <App />
  </BrowserRouter>
);
if (root.querySelector('main')) hydrateRoot(root, app);
else createRoot(root).render(app);
