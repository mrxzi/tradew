import React, { useEffect, useRef, memo } from 'react';

function TradingViewWidget() {
  const container = useRef(null);

  useEffect(() => {
    const el = container.current;
    if (!el) return;

    // Prevent duplicate widgets under React 18 StrictMode double-mount
    const widgetSlot = el.querySelector('.tradingview-widget-container__widget');
    if (widgetSlot) widgetSlot.innerHTML = '';
    const existingScript = el.querySelector('script');
    if (existingScript) existingScript.remove();

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-symbol-info.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbol: 'BINANCE:BTCUSDT',
      colorTheme: 'dark',
      isTransparent: false,
      locale: 'en',
      width: '550',
    });
    el.appendChild(script);

    return () => {
      if (widgetSlot) widgetSlot.innerHTML = '';
      if (script.parentNode === el) el.removeChild(script);
    };
  }, []);

  return (
    <div className="tradingview-widget-container" ref={container}>
      <div className="tradingview-widget-container__widget" />
      <div className="tradingview-widget-copyright mt-2 text-center text-[11px] text-[#94A3B8]">
        <a
          href="https://www.tradingview.com/symbols/BINANCE-BTCUSDT/"
          rel="noopener nofollow"
          target="_blank"
          className="text-blue-400 hover:underline"
        >
          BTCUSDT performance
        </a>
        <span className="trademark">&nbsp;by TradingView</span>
      </div>
    </div>
  );
}

export default memo(TradingViewWidget);
