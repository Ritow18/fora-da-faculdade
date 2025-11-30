//saidas
import { addData } from "../db/indexedDB.js";
const node_api = "http://localhost:3000";

async function registrarSaida(saidaData) {
    try {
        const r = await fetch(`${node_api}/api/remove-item`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(saidaData)
        });

        if (!r.ok) throw new Error("Falha servidor");
        console.log("Saída enviada ao servidor!");
    }
    catch (e) {
        console.warn("Sem internet! Salvando offline…");
        await addData("saidas", saidaData);
    }
}

export function initShipments(){
    const showShipmentFormBtn = document.getElementById('showAddShipmentForm');
    const cancelShipmentFormBtn = document.getElementById('cancelAddShipment');
    const shipmentListView = document.getElementById('shipment-list-view');
    const shipmentFormView = document.getElementById('shipment-form-view');
    const addItemShipmentBtn = document.getElementById('addItemShipment');
    const itemsShipmentList = document.getElementById('items-shipment-list');

    if(!shipmentListView || !shipmentFormView) return;

    function toggleShipmentView(showForm){
        shipmentListView.style.display = showForm ? 'none' : 'block';
        shipmentFormView.style.display = showForm ? 'block' : 'none';
        if(showForm) window.scrollTo(0,0);
    }

    if(showShipmentFormBtn) showShipmentFormBtn.addEventListener('click', ()=> toggleShipmentView(true));
    if(cancelShipmentFormBtn) cancelShipmentFormBtn.addEventListener('click', ()=> toggleShipmentView(false));

    // Template para um novo campo de item (Similar ao de Entrada, mas sem o campo de preço de custo)
    const newShipmentItemTemplate = `
        <div class="item-entry">
            <input type="text" placeholder="Produto (Ex: Parafuso A10)" class="item-input">
            <input type="number" placeholder="Qtd" class="item-input small-input" min="1">
            <button type="button" class="btn-small delete-btn remove-shipment-item"><i class="fas fa-times"></i></button>
        </div>
    `;

    // Função para adicionar o novo item de saída
    function addItemShipmentEntry(){
        
        if(!itemsShipmentList) return;
        
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = newShipmentItemTemplate.trim();
        const newItem = tempDiv.firstChild;
        itemsShipmentList.appendChild(newItem);

        // adiciona o listener de exclusão ao novo botão
        newItem.querySelector('.remove-shipment-item').addEventListener('click', removeShipmentItemEntry);
    }

    // Função para remover o item de saída
    function removeShipmentItemEntry(e){
        const entry = e.target.closest('.item-entry');
        if(entry) entry.remove();
    }
    // Listener para o botão 'Adicionar Item' de Saída
    if(addItemShipmentBtn) addItemShipmentBtn.addEventListener('click', addItemShipmentEntry);

    // Adiciona listener de exclusão aos botões já existentes (do exemplo estático)
    if(itemsShipmentList){
        itemsShipmentList.querySelectorAll('.remove-shipment-item').forEach(btn => btn.addEventListener('click', removeShipmentItemEntry));
    }

    // Ação de Salvar (Apenas demonstração)
    const saveShipmentBtn = shipmentFormView ? shipmentFormView.querySelector('button[type="submit"]'): null;
    if(saveShipmentBtn){
        saveShipmentBtn.addEventListener('click', async (e) => {
            e.preventDefault();

            const items = [...itemsShipmentList.querySelectorAll('.item-entry')].map(entry => ({
                produto: entry.children[0].value,
                quantidade: Number(entry.children[1].value)
            }));

            const saidaData = {
                data: new Date().toISOString(),
                itens: items
            };

            await registrarSaida(saidaData);

            toggleShipmentView(false);
        });

    }
}
