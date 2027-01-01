import { createRoot } from 'react-dom/client';
import '@fontsource/mukta/400.css';
import '@fontsource/mukta/700.css';
import App from './App';
import { initMobileMenu } from './utils/mobileMenu';
import { initLanguage } from './i18n';
initLanguage();
initMobileMenu();
createRoot(document.getElementById('root')).render(<App />);
