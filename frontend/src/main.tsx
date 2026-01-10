import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { logger } from './lib/logger';

logger.info('Application starting...');

logger.time('App Render');
createRoot(document.getElementById('root')!).render(
  <App />
);
logger.timeEnd('App Render');
logger.info('Application rendered successfully');
