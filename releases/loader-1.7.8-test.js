/* IRL Title — V1.7.8 staging loader */
(() => {
  'use strict';
  const ENGINE_URL = 'https://cliffcreates.github.io/irl-title-overlay/releases/engine-1.7.8-test.js';
  let latest = null, channel = null, loading = false, retryTimer;
  function start() {
    if (!latest || loading) return;
    if (window.IRLTitleEngine && typeof window.IRLTitleEngine.load === 'function') {
      window.IRLTitleEngine.load(latest, channel);
      console.log('[IRL Title] Remote engine ready:', window.IRLTitleEngine.version);
      return;
    }
    loading = true;
    const script = document.createElement('script');
    script.src = ENGINE_URL + '?load=' + Date.now();
    script.async = true;
    let done = false;
    const timeout = setTimeout(() => finish(false), 12000);
    function finish(ok) {
      if (done) return;
      done = true; clearTimeout(timeout); loading = false;
      if (ok && window.IRLTitleEngine) start();
      else { script.remove(); clearTimeout(retryTimer); retryTimer = setTimeout(start, 5000); }
    }
    script.onload = () => finish(true);
    script.onerror = () => finish(false);
    document.head.appendChild(script);
  }
  window.addEventListener('onWidgetLoad', event => {
    const detail = event.detail || {};
    latest = JSON.parse(JSON.stringify(detail.fieldData || {}));
    channel = detail.channel || null;
    clearTimeout(retryTimer);
    start();
  });
})();