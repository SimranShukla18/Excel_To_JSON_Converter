import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import ExcelToJsonConverter from './components/ExcelToJsonConverter';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ExcelToJsonConverter />
  </React.StrictMode>
);