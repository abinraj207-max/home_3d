import { HOUSE_MODELS, getModelById } from './models/catalog.js';
import { mountHomePage } from './ui/homePage.js';
import { mountViewer } from './viewer/viewerApp.js';

const appEl = document.getElementById('app');
let activeView = null;

function openCatalog(updateHash = true) {
  if (activeView) {
    activeView.dispose();
    activeView = null;
  }
  document.body.classList.remove('viewer-active');
  if (updateHash && location.hash) {
    history.pushState(null, '', location.pathname);
  }
  activeView = mountHomePage(appEl, {
    models: HOUSE_MODELS,
    onSelectModel: (modelId) => openModel(modelId, true)
  });
}

function openModel(modelId, updateHash = true) {
  if (activeView) {
    activeView.dispose();
    activeView = null;
  }
  const modelDef = getModelById(modelId);
  document.body.classList.add('viewer-active');
  if (updateHash && location.hash !== `#${modelDef.id}`) {
    history.pushState(null, '', `#${modelDef.id}`);
  }
  activeView = mountViewer(appEl, {
    modelDef,
    allModels: HOUSE_MODELS,
    onBackToCatalog: () => openCatalog(true),
    onSwitchModel: (nextId) => openModel(nextId, true)
  });
}

function syncRouteFromHash() {
  const hashId = location.hash.replace('#', '').trim();
  if (hashId && HOUSE_MODELS.some((m) => m.id === hashId)) {
    openModel(hashId, false);
  } else {
    openCatalog(false);
  }
}

window.addEventListener('hashchange', syncRouteFromHash);
syncRouteFromHash();
