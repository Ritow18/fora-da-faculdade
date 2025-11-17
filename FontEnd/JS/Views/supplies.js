//fornecedores

export function initSuppliers(){
    const showSupplierFormBtn = document.getElementById('showAddSupplierForm');
    const cancelSupplierFormBtn = document.getElementById('cancelAddSupplier');
    const supplierListView = document.getElementById('supplier-list-view');
    const supplierFormView = document.getElementById('supplier-form-view');

    if(!supplierListView || !supplierFormView) return; // garante que supplierListView e supplierFormView não chegue vazio na function

    // Função para alternar a exibição da lista e do formulário de fornecedor
    function toggleSupplierView(showForm){
        supplierListView.style.display = showForm ? 'none' : 'block';
        supplierFormView.style.display = showForm ? 'block' : 'none';
        if(showForm) window.scrollTo(0,0);
    }

    if(showSupplierFormBtn) showSupplierFormBtn.addEventListener('click', ()=> toggleSupplierView(true));

    if(cancelSupplierFormBtn) cancelSupplierFormBtn.addEventListener('click', ()=> toggleSupplierView(false));

    // ação para salvar no momento apenas para demonstração
    const saveSupplierBtn = supplierFormView.querySelector('button[type="submit"]');
    if(saveSupplierBtn){
        saveSupplierBtn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Fornecedor Cadastrado com sucesso! (Back-end não implementado)');
        toggleSupplierView(false);
        });
    }
}
