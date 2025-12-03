//fornecedores
export function initSuppliers(){
    const showSupplierFormBtn = document.getElementById('showAddSupplierForm');
    const cancelSupplierFormBtn = document.getElementById('cancelAddSupplier');
    const supplierListView = document.getElementById('supplier-list-view');
    const supplierFormView = document.getElementById('supplier-form-view');

    if(!supplierListView || !supplierFormView) return;

    function toggleSupplierView(showForm){
        supplierListView.style.display = showForm ? 'none' : 'block';
        supplierFormView.style.display = showForm ? 'block' : 'none';
        if(showForm) window.scrollTo(0,0);
    }

    if(showSupplierFormBtn) showSupplierFormBtn.addEventListener('click', ()=> toggleSupplierView(true));
    if(cancelSupplierFormBtn) cancelSupplierFormBtn.addEventListener('click', ()=> toggleSupplierView(false));

    // botão de salvar
    const saveSupplierBtn = supplierFormView.querySelector('button[type="submit"]');

    if(saveSupplierBtn){
        saveSupplierBtn.addEventListener('click', async (e) => {
            e.preventDefault();

            // pegando valores do form
            const Razao_social   = document.getElementById('supplierName').value.trim();
            const ContatoPrincipal = document.getElementById('contactName').value.trim();
            const Telefone      = document.getElementById('supplierPhone').value.trim();

            // backend exige CNPJ → (provisório até você colocar o campo)
            const CNPJ = "00000000000000";

            if(!Razao_social){
                alert("O nome da empresa é obrigatório!");
                return;
            }

            const payload = {
                Razao_social,
                CNPJ: "",
                Telefone,
                ContatoPrincipal,
                IE: "",
                Email: "",
                Endereco: "",
                Cidade: "",
                Estado: "",
                CEP: "",
                Observacoes: "",
                Status: 1
            };

            try {
                const response = await fetch('/api/add-supplier', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                let result = null;
                const text = await response.text();
                if(text) result = JSON.parse(text);

                if(response.ok){
                    alert("Fornecedor cadastrado com sucesso!");
                    toggleSupplierView(false);
                } else {
                    alert(result.message || "Erro no cadastro.");
                }

            } catch (err) {
                console.error("Erro ao enviar fornecedor:", err);
                alert("Erro de conexão com o servidor!");
            }
        });
    }
}
