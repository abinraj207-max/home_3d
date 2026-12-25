import React, { useEffect, useRef, useState } from 'react';
import { HOUSE_MODELS } from './models/catalog.js';
import { mountHomePage } from './ui/homePage.js';
import { ArchStudioViewer } from './arch36x42/ArchStudioViewer';

type RouteState = { kind: 'catalog' } | { kind: 'arch36x42' };

function parseHash(): RouteState {
  const h = location.hash.replace('#', '').trim();
  if (h === 'arch-36x42') return { kind: 'arch36x42' };
  return { kind: 'catalog' };
}

export const App: React.FC = () => {
  const [route, setRoute] = useState<RouteState>(parseHash);
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const goCatalog = () => {
    if (location.hash) history.pushState(null, '', location.pathname);
    setRoute({ kind: 'catalog' });
  };

  const goModel1 = () => {
    if (location.hash !== '#arch-36x42') history.pushState(null, '', '#arch-36x42');
    setRoute({ kind: 'arch36x42' });
  };

  useEffect(() => {
    const host = hostRef.current;
    if (route.kind === 'arch36x42') {
      document.body.classList.add('viewer-active');
      return;
    }

    document.body.classList.remove('viewer-active');
    if (!host) return;
    const page = mountHomePage(host, {
      models: HOUSE_MODELS,
      onSelectModel: () => goModel1()
    });
    return () => page.dispose();
  }, [route]);

  if (route.kind === 'arch36x42') {
    return <ArchStudioViewer onBackToCatalog={goCatalog} />;
  }

  return <div ref={hostRef} className="legacy-host" />;
};
