// arquivo main dos arquivos frontEnd para monitoramento e envio para o html
// FrontEnd/Js/main.js
import { initNavigation } from './navigation.js';
import { initUIThemeZoom } from './ui-theme-zoom.js';
import { initAuth } from './authLogin.js';
import { initProducts } from './Views/products.js';
import { initReceipts } from './Views/receips.js';
import { initShipments } from './Views/shipments.js';
import { initSuppliers } from './Views/supplies.js';
import { initReports } from './reports.js';
import { initConfigPanel } from './config-panel.js';

// Garantir inicialização após DOM ready
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initUIThemeZoom();
  initAuth();
  initProducts();
  initReceipts();
  initShipments();
  initSuppliers();
  initReports();
  initConfigPanel();
});
