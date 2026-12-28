import { useEffect, useState } from 'react';

// True only on wide screens, for people who haven't asked for less motion,
// and only after the page has loaded. Heavy visuals wait for this.
export const useHeavyVisuals = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1025px) and (prefers-reduced-motion: no-preference)');
    let timer;
    const update = () => {
      clearTimeout(timer);
      if (query.matches) timer = setTimeout(() => setReady(true), 300);
      else setReady(false);
    };
    const start = () => {
      update();
      query.addEventListener('change', update);
    };

    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', start);
      query.removeEventListener('change', update);
    };
  }, []);

  return ready;
};
