import React, { useEffect, useRef, useState } from 'react';
import { HOUSE_MODELS, getModelById } from './models/catalog.js';
import { mountHomePage } from './ui/homePage.js';
import { mountViewer } from './viewer/viewerApp.js';
import { ArchStudioViewer } from './arch36x42/ArchStudioViewer';

type RouteState =
  | { kind: 'catalog' }
  | { kind: 'arch36x42' }
  | { kind: 'legacyModel'; modelId: string };

function parseHash(): RouteState {
  const h = location.hash.replace('#', '').trim();
  if (h === 'arch-36x42') return { kind: 'arch36x42' };
  if (h && HOUSE_MODELS.some((m: { id: string }) => m.id === h)) {
    return { kind: 'legacyModel', modelId: h };
  }
  return { kind: 'catalog' };
}

export const App: React.FC = () => {
  const [route, setRoute] = useState<RouteState>(parseHash);
  const legacyHostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const goCatalog = () => {
    if (location.hash) history.pushState(null, '', location.pathname);
    setRoute({ kind: 'catalog' });
  };

  const goArch36x42 = () => {
    if (location.hash !== '#arch-36x42') history.pushState(null, '', '#arch-36x42');
    setRoute({ kind: 'arch36x42' });
  };

  const goLegacyModel = (modelId: string) => {
    if (location.hash !== `#${modelId}`) history.pushState(null, '', `#${modelId}`);
    setRoute({ kind: 'legacyModel', modelId });
  };

  useEffect(() => {
    const host = legacyHostRef.current;
    if (!host) return;

    if (route.kind === 'arch36x42') {
      document.body.classList.add('viewer-active');
      return;
    }

    if (route.kind === 'catalog') {
      document.body.classList.remove('viewer-active');
      const page = mountHomePage(host, {
        models: HOUSE_MODELS,
        onSelectModel: (id: string) => goLegacyModel(id)
      });

      // Inject featured 36' x 42' Architectural Studio Banner at top of catalog
      const catalogRoot = host.querySelector('.catalog-page');
      const hero = host.querySelector('.catalog-hero');
      if (catalogRoot && hero) {
        const featured = document.createElement('section');
        featured.className = 'featured-arch-banner';
        featured.innerHTML = `
          <div>
            <span class="hero-eyebrow">NEW · REACT + TYPESCRIPT ARCHITECTURAL STUDIO</span>
            <h3>36&apos;-0&quot; × 42&apos;-0&quot; Premium Modern Residence (Strict 4-Side Orientation)</h3>
            <p>Verified floor plan with Master 17&apos;×16&apos;, Private Attached Bath 8&apos;×16&apos;, Room 11&apos;×13&apos;, Open Sitout 7&apos;×18&apos;, Hall 28&apos;×15&apos;, Dog-Leg Staircase, 1F Bedroom + Open Terrace, Cutaway, Exploded View &amp; QC Audit.</p>
          </div>
          <button class="launch-3d-btn featured-launch-btn">Open 36&apos; × 42&apos; Architectural Studio →</button>
        `;
        featured.querySelector('button')?.addEventListener('click', goArch36x42);
        catalogRoot.insertBefore(featured, hero);
      }

      return () => page.dispose();
    }

    document.body.classList.add('viewer-active');
    const modelDef = getModelById(route.modelId);
    const viewer = mountViewer(host, {
      modelDef,
      allModels: HOUSE_MODELS,
      onBackToCatalog: goCatalog,
      onSwitchModel: (nextId: string) => goLegacyModel(nextId)
    });
    return () => viewer.dispose();
  }, [route]);

  if (route.kind === 'arch36x42') {
    return <ArchStudioViewer onBackToCatalog={goCatalog} />;
  }

  return <div ref={legacyHostRef} className="legacy-host" />;
};
