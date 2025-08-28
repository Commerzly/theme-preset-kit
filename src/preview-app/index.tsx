import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { PreviewApp } from './PreviewApp';
import '../themes/custom/styles.css';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <PreviewApp />
    </BrowserRouter>
  </React.StrictMode>
);