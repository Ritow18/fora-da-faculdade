export function initProducts() {
    const showFormBtn = document.getElementById('showAddProductForm');

    // como não existe mais form nesta tela, removemos tudo abaixo

    if (showFormBtn) {
        showFormBtn.addEventListener('click', () => {
            
            // 1. Desativa todas as páginas
            document.querySelectorAll('.page-content').forEach(page => {
                page.classList.remove('active-page');
            });

            // 2. Ativa a página de ENTRADA (ID correto)
            const receiptsPage = document.getElementById('entrada');
            if (receiptsPage) receiptsPage.classList.add('active-page');

            // 3. Ajusta o item do menu como ativo
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');

                // AQUI você deve colocar exatamente o data-page usado no menu
                if (item.getAttribute('data-page') === 'entrada') {
                    item.classList.add('active');
                }
            });

            // 4. Abre automaticamente o formulário de entrada
            const showReceiptFormBtn = document.getElementById('showAddReceiptForm');
            if (showReceiptFormBtn) showReceiptFormBtn.click();
        });
    }
}
