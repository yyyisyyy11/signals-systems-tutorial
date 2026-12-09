(() => {
  'use strict';
  const measurementId = document.currentScript?.dataset.measurementId;
  if (!/^G-[A-Z0-9]+$/.test(measurementId || '')) return;
  const preferenceKey = 'sns.analytics.disabled';
  let disabled = false;
  try { disabled = localStorage.getItem(preferenceKey) === 'true'; } catch (_) {}
  window['ga-disable-' + measurementId] = disabled;

  const button = document.getElementById('analytics-toggle');
  const status = document.getElementById('analytics-status');
  if (status) status.textContent = disabled ? '本浏览器已关闭访问统计' : '访问统计：Google Analytics';
  if (button) {
    button.textContent = disabled ? '开启统计' : '关闭统计';
    button.addEventListener('click', () => {
      const next = !disabled;
      try { localStorage.setItem(preferenceKey, String(next)); } catch (_) { return; }
      window['ga-disable-' + measurementId] = next;
      location.reload();
    });
  }
  if (disabled || navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') {
    if (!disabled && status) status.textContent = '本浏览器的隐私设置已阻止访问统计';
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    send_page_view: true
  });
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
  document.head.appendChild(tag);
})();
