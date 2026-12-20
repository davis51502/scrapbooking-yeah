import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import App from './App';

// The menu uses the native Popover API. Older browsers (for example iPads
// before iOS 17) get a small polyfill, loaded only when it's missing.
if (!Object.prototype.hasOwnProperty.call(HTMLElement.prototype, 'popover')) {
  import('@oddbird/popover-polyfill');
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
