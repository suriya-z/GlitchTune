import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import { preload } from './routes';
import { initAnalytics } from './lib/analytics';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Every page is prerendered at build time (scripts/prerender.js). React adopts that HTML instead of
// rebuilding it, once the page's own chunk is loaded; a page without prerendered HTML (dev) renders fresh.
preload(window.location.pathname).finally(() => {
  if (container.firstElementChild) hydrateRoot(container, app);
  else createRoot(container).render(app);
  initAnalytics();
});
