// arquivo main dos arquivos frontEnd para monitoramento e envio para o html
import { initNavigation } from './navigation.js';
import { initUIThemeZoom } from './ui-theme-zoom.js';
import { initAuth } from './authLogin.js';
import { initProducts } from './Views/products.js';
import { initReceipts } from './Views/receips.js';
import { initShipments } from './Views/shipments.js';
import { initSuppliers } from './Views/supplies.js';
import { initReports } from './reports.js';
import { initConfigPanel } from './config-panel.js';
import { openDatabase } from './db/indexedDB.js';
import { syncOfflineData } from './offline/sync.js';

async function initApp() {
  try{
    await openDatabase();
    console.log("indexedDB funcional")
  }catch (e){
    console.error("falha ao carregar o indexedDB",e)
  }
}

// Garantir inicialização após DOM ready
document.addEventListener('DOMContentLoaded', async () => {
  await initApp();

  initNavigation();
  initUIThemeZoom();
  initAuth();
  initProducts();
  initReceipts();
  initShipments();
  initSuppliers();
  initReports();
  initConfigPanel();
  syncOfflineData();
});

window.addEventListener("online",() =>{
  console.log("internet voltou, sincronizando...");
  syncOfflineData();
});
