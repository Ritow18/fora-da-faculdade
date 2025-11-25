// receips
export function initReceipts(){
    const showReceiptFormBtn = document.getElementById('showAddReceiptForm');
    const cancelReceiptFormBtn = document.getElementById('cancelAddReceipt');
    const receiptListView = document.getElementById('receipt-list-view');
    const receiptFormView = document.getElementById('receipt-form-view');
    const addItemReceiptBtn = document.getElementById('addItemReceipt');
    const itemsReceivedList = document.getElementById('items-received-list');

    if(!receiptListView || !receiptFormView) return;  //evitando que receiptListView ou receipFormView esteja vazio ao chegar na função

    // Função para alternar a exibição da lista e do formulário de recebimento
    function toggleReceiptView(showForm){
        receiptListView.style.display = showForm ? 'none' : 'block';
        receiptFormView.style.display = showForm ? 'block' : 'none';
        if(showForm) window.scrollTo(0,0);
    }
    if(showReceiptFormBtn) { 
        showReceiptFormBtn.addEventListener('click', ()=> toggleReceiptView(true));
    }
    if(cancelReceiptFormBtn) { 
        cancelReceiptFormBtn.addEventListener('click', ()=> toggleReceiptView(false));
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

    // salvar demo
    const saveReceiptBtn = receiptFormView ? receiptFormView.querySelector('button[type="submit"]'): null;
    if(saveReceiptBtn){
        saveReceiptBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Entrada de Estoque Registrada com sucesso! (Back-end não implementado)');
            toggleReceiptView(false);
        });
    }
}
