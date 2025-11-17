//  
export function initProducts(){
    const showFormBtn = document.getElementById('showAddProductForm');
    const cancelFormBtn = document.getElementById('cancelAddProduct');
    const listView = document.getElementById('product-list-view');
    const formView = document.getElementById('product-form-view');

    if(!listView || !formView) return;

    function toggleProductView(showForm){

        listView.style.display = showForm ? 'none' : 'block'; // mudado para if ternario
        formView.style.display = showForm ? 'block' : 'none'; // mudado para if ternario
         if(showForm) window.scrollTo(0,0);
    }
    
    if(showFormBtn) showFormBtn.addEventListener('click', ()=> toggleProductView(true));
    if(cancelFormBtn) cancelFormBtn.addEventListener('click', ()=> toggleProductView(false));

    // salvar demo (você pode trocar para enviar ao backend)
    const saveFormBtn = formView.querySelector('button[type="submit"]');
    if(saveFormBtn){
        saveFormBtn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Produto salvo com sucesso! (Funcionalidade de back-end não implementada)');
        toggleProductView(false);
        });
    }
}
