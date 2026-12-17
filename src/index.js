import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './fonts.css';
import './stream.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { HelmetProvider } from 'react-helmet-async';
import { PrefsProvider } from './compontants/prefs.jsx';
import { installErrorBeacon } from './compontants/telemetry.js';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
   <HelmetProvider>
    <PrefsProvider>
      <App />
    </PrefsProvider>
</HelmetProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

// شاشة الإقلاع في public/index.html تُزال بعد أول رسم، فلا تبقى أمام الواجهة.
const boot = document.getElementById("boot");
if (boot) {
  window.requestAnimationFrame(() => {
    boot.classList.add("is-done");
    window.setTimeout(() => boot.remove(), 380);
  });
}
// النسخة المسبقة التي يولّدها scripts/prerender.js وقت البناء تُزال بعد أول رسم،
// حتى يرى الزائر واجهة React وحدها. الزائر بلا JavaScript يبقى أمام النص الكامل.
const prerendered = document.getElementById("prerender");
if (prerendered) {
  window.setTimeout(() => prerendered.remove(), 0);
}

installErrorBeacon();

reportWebVitals();
