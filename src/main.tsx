import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/roboto-mono/latin.css';
import '@/styles/index.scss';
import App from '@/components/App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
