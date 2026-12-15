window.addEventListener('error', (e) => {
  document.body.innerHTML = `<pre style="color:red;background:#fff;padding:16px;white-space:pre-wrap;font-size:13px;">خطا: ${e.message}\n${e.filename}:${e.lineno}</pre>`;
});
window.addEventListener('unhandledrejection', (e) => {
  document.body.innerHTML = `<pre style="color:red;background:#fff;padding:16px;white-space:pre-wrap;font-size:13px;">خطای Promise: ${e.reason}</pre>`;
});

import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
