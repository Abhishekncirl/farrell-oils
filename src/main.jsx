import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';
import { ContactProvider } from './context/ContactContext.jsx';
import './index.css';
import { enableReveal } from './lib/reveal.js';

enableReveal();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ContactProvider>
          <App />
        </ContactProvider>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
);
