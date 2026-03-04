// receips]
import { addData } from "../db/indexedDB.js";
const node_api = "http://localhost:3000";

async function registrarEntrada(dataEntrada) {
    try {
        const resposta = await fetch(`${node_api}/api/add-item`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dataEntrada)
        });

        if (!resposta.ok) throw new Error("Falha no servidor");

        console.log("Entrada enviada ao servidor com sucesso!");
    }
    catch (erro) {
        console.warn("Sem internet! Salvando offline...", erro);
        await addData("entradas", dataEntrada);
    }
}

export function initReceipts(){
    //
    const showReceiptFormBtn = document.getElementById('showAddReceiptForm');
    //
    const cancelReceiptFormBtn = document.getElementById('cancelAddReceipt');
    // valor booleano para mostrar ou não o form de adicionar itens
    const receiptListView = document.getElementById('receipt-list-view');
    //
    const receiptFormView = document.getElementById('receipt-form-view');
    //
    const addItemReceiptBtn = document.getElementById('addItemReceipt');
    //
    const itemsReceivedList = document.getElementById('items-received-list');

    if(!receiptListView || !receiptFormView) return;  //evitando que receiptListView ou receipFormView esteja vazio ao chegar na função

    // Função para alternar a exibição da lista e do formulário de recebimento
    function toggleReceiptView(showForm){
        receiptListView.style.display = showForm ? 'none' : 'block';
        receiptFormView.style.display = showForm ? 'block' : 'none';
        if(showForm) window.scrollTo(0,0);
    }
    // Attach event listeners to show/hide receipt form buttons if they exist
    if (showReceiptFormBtn && cancelReceiptFormBtn) {
            showReceiptFormBtn.addEventListener('click', () => toggleReceiptView(true));
            cancelReceiptFormBtn.addEventListener('click', () => toggleReceiptView(false));
    }

    // Template para um novo campo de item (HTML literal)
    const newItemTemplate = `
        <div class="item-entry">
            <input type="text" placeholder="Produto (Ex: Parafuso A10)" class="item-input">
            <input type="number" placeholder="Qtd" class="item-input small-input" min="1">
            <input type="number" step="0.01" placeholder="Preço Unitário R$" class="item-input small-input" min="0">
            <button type="button" class="btn-small delete-btn"><i class="fas fa-times"></i></button>
        </div>
    `;
    // as seguintes funções ainda estão somente para demonstração inicial
    // Função para adicionar o novo item
    function addItemEntry(){
        if(!itemsReceivedList) return;
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = newItemTemplate.trim();
        const newItem = tempDiv.firstChild;
        itemsReceivedList.appendChild(newItem);
        newItem.querySelector('.delete-btn').addEventListener('click', removeItemEntry);
    }

    // Função para remover o item
    function removeItemEntry(e){
        const entry = e.target.closest('.item-entry');
        if(entry) entry.remove();
    }
    if(addItemReceiptBtn) addItemReceiptBtn.addEventListener('click', addItemEntry);
    if(itemsReceivedList){
        itemsReceivedList.querySelectorAll('.delete-btn').forEach(btn => btn.addEventListener('click', removeItemEntry));
    }

    const saveReceiptBtn = receiptFormView ? receiptFormView.querySelector('button[type="submit"]'): null;
    saveReceiptBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        const unidMedidaInput = document.getElementById('unidadeMedida').value;
        // const fornecedorInput = document.getElementById('fornecedorReceipt').value; //temporario
        // const nfIdInput = document.getElementById('nfId').value;

        //grupos
        const grupoInput = document.getElementById('grupoInput').value;
        const subGrupoInput = document.getElementById('subGrupoInput').value;
        const setorInput = document.getElementById('setorInput').value;
        const localInput = document.getElementById('localInput').value;

        // Coleta os itens do formulário 
        const items = [...itemsReceivedList.querySelectorAll('.item-entry')].map(entry => ({
            Nome_item: entry.children[0].value, //este
            quantidade: Number(entry.children[1].value), //este
            preco: Number(entry.children[2].value), //e este, estão desta forma pois já vem deste arquivo no html puro de cima

            Unid_medida: unidMedidaInput, 
            Setor: setorInput,
            Grupo: grupoInput, 
            SubGrupo: subGrupoInput, 
            Local:localInput,
            
            //temporario, mudar depois:
            Nome_fornecedor: fornecedor,
            ID_fornecedor: null            
        }));

        const dataEntrada = { itens: items };

        await (dataEntrada);

        toggleReceiptView(false);
    });

}
/*    */ 