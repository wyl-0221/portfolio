import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App';
import '@fontsource-variable/inter';
import '@fontsource-variable/noto-sans-sc';
import '@fontsource/ibm-plex-mono/latin-400.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/explorer.css';
import './styles/paper-material.css';
import './styles/archive-intro.css';
import './styles/archive-reading.css';
import './styles/exhibit-preview.css';
import './styles/editorial.css';
import './styles/publication.css';

// The static host also serves explicit index.html URLs for directory routes.
// Normalize them before the router reads the location, keeping search and hash.
const entryUrl = new URL(window.location.href);
if (entryUrl.pathname.endsWith('/index.html')) {
  entryUrl.pathname = entryUrl.pathname.slice(0, -'index.html'.length);
  window.history.replaceState(window.history.state, '', entryUrl);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
