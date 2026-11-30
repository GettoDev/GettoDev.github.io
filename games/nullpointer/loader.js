// loader.js - Arranque del build WASM de PALUGO.
//
// - Importa ./pkg/palugo.js (generado por wasm-bindgen --target web).
// - Inicializa el modulo wasm (await init) y llama a palugo_boot() o
//   palugo_boot_ads() segun la URL: ?ads=1 / ?sdk=1 activan el SDK.
// - Muestra errores claros en pantalla si falta pkg/ o el wasm falla.

const fill = document.getElementById('palugo-preload-fill');
const msg = document.getElementById('palugo-preload-msg');

function setProgress(pct, text) {
  if (fill) fill.style.width = `${Math.round(pct)}%`;
  if (text && msg) msg.textContent = text;
}

function fail(text) {
  setProgress(100, text);
  console.error('[palugo]', text);
}

async function main() {
  setProgress(10, 'Loading WASM module...');
  let mod;
  try {
    mod = await import('./pkg/palugo.js?v=20261129215407');
  } catch (e) {
    fail('No se encontro el build WASM. Ejecuta Rust/build-web.ps1 primero.\n(' + (e && e.message ? e.message : e) + ')');
    return;
  }

  setProgress(40, 'Initializing WASM...');
  try {
    // wasm-bindgen --target web: la exportacion por defecto es init().
    if (typeof mod.default === 'function') {
      await mod.default();
    }
  } catch (e) {
    fail('Error inicializando WASM.\n(' + (e && e.message ? e.message : e) + ')');
    return;
  }

  setProgress(80, 'Starting engine...');
  const params = new URLSearchParams(location.search);
  const ads = params.has('ads') || params.has('sdk');
  try {
    if (ads && typeof mod.palugo_boot_ads === 'function') {
      mod.palugo_boot_ads();
    } else if (typeof mod.palugo_boot === 'function') {
      mod.palugo_boot();
    } else {
      fail('El modulo WASM no exporta palugo_boot(). Recompila con build-web.ps1.');
      return;
    }
  } catch (e) {
    fail('Error arrancando PALUGO.\n(' + (e && e.message ? e.message : e) + ')');
    return;
  }

  // El motor dibuja su propia LoadingScreen en canvas; retiramos el preload.
  setProgress(100, 'Ready.');
  const preload = document.getElementById('palugo-preload');
  if (preload) {
    preload.style.transition = 'opacity 0.3s';
    preload.style.opacity = '0';
    setTimeout(() => preload.remove(), 350);
  }
}

main();
