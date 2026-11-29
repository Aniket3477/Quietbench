import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App, {preloadRoute} from './App.tsx';
import './index.css';

async function renderApp() {
  try {
    await preloadRoute(window.location.pathname);
  } catch (error) {
    console.error('Route preload failed; rendering the application without waiting.', error);
  }

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

void renderApp();
