document.addEventListener('DOMContentLoaded', () => {
    // 1. NAVEGAÇÃO ENTRE TELAS E ESTADO ATIVO DO MENU
    // -----------------------------------------------------------------
    const navItems = document.querySelectorAll('.nav-item');
    const pageContents = document.querySelectorAll('.page-content');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault(); // Evita que o link navegue para #

            // Ação: Desativa o item de menu ativo e esconde a tela ativa
            navItems.forEach(nav => nav.classList.remove('active'));
            pageContents.forEach(content => content.classList.remove('active-page'));

            // Ação: Ativa o novo item de menu e mostra a tela correspondente
            const targetPage = item.getAttribute('data-page');
            document.getElementById(targetPage).classList.add('active-page');
            item.classList.add('active');

            // Fechar o menu lateral em telas pequenas após a navegação
            const sidebar = document.querySelector('.sidebar');
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('open');
            }
        });
    });

    // -----------------------------------------------------------------
    // 2. MENU RESPONSIVO (TOGGLE)
    // -----------------------------------------------------------------
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');

    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    // -----------------------------------------------------------------
    // 3. DARK MODE (MODO ESCURO)
    // -----------------------------------------------------------------
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;

    // Função para aplicar o modo com base no localStorage
    function applyTheme(isDarkMode) {
        if (isDarkMode) {
            body.classList.add('dark-mode');
            darkModeToggle.checked = true;
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-mode');
            darkModeToggle.checked = false;
            localStorage.setItem('theme', 'light');
        }
    }

    // Verifica o tema salvo no localStorage ao carregar a página
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        applyTheme(true);
    } else {
        applyTheme(false); // Garante que o tema claro seja o padrão ou o salvo
    }

    // Listener para o toggle switch
    darkModeToggle.addEventListener('change', () => {
        applyTheme(darkModeToggle.checked);
    });

    // -----------------------------------------------------------------
    // 4. CONTROLE DE TAMANHO DA FONTE (ZOOM)
    // -----------------------------------------------------------------
    const increaseBtn = document.getElementById('increaseFont');
    const decreaseBtn = document.getElementById('decreaseFont');
    const fontSizeDisplay = document.getElementById('currentFontSize');
    
    // Níveis de zoom: 0 = Padrão (16px), 1 = Médio (18px), 2 = Grande (20px)
    let zoomLevel = parseInt(localStorage.getItem('zoomLevel')) || 0; 
    const fontSizes = [16, 18, 20]; // Tamanhos em pixels
    const displayNames = ["Padrão", "Médio", "Grande"];

    function updateFontSize() {
        // Aplica o tamanho da fonte em todos os elementos (diretamente no body para afetar 'em' e 'rem')
        document.documentElement.style.setProperty('--base-font-size', `${fontSizes[zoomLevel]}px`);
        fontSizeDisplay.textContent = displayNames[zoomLevel];
        localStorage.setItem('zoomLevel', zoomLevel);

        // Habilita/Desabilita os botões para indicar o limite
        decreaseBtn.disabled = zoomLevel === 0;
        increaseBtn.disabled = zoomLevel === fontSizes.length - 1;
    }

    // Inicializa com o nível salvo
    updateFontSize(); 

    increaseBtn.addEventListener('click', () => {
        if (zoomLevel < fontSizes.length - 1) {
            zoomLevel++;
            updateFontSize();
        }
    });

    decreaseBtn.addEventListener('click', () => {
        if (zoomLevel > 0) {
            zoomLevel--;
            updateFontSize();
        }
    });
    // -----------------------------------------------------------------
    // 12. TELA DE LOGIN (conectada a api real)
    // -----------------------------------------------------------------
    console.log("✅ Script carregado. Procurando formulário...");
    const loginForm = document.getElementById('login-form');
    console.log("🔍 loginForm:", loginForm);
    const loginScreen = document.getElementById('login-screen');
    const appContainer = document.getElementById('appContainer');
    //mostrar / ocultar senha
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('togglePassword');

    if(passwordInput && togglePassword){
        togglePassword.addEventListener('click',function(){
            //altera para ver ou não o texto
            const type = passwordInput.getAttribute('type') === 'password'? 'text' : 'password';
             passwordInput.setAttribute('type',type);
            //altera o icone para olho aberto ou fechado
            if(type === 'text'){
                this.classList.remove('bxs-hide');
                this.classList.add('bxs-show');
            } else {
                this.classList.remove('bxs-show');
                this.classList.add('bxs-hide');
            }
        });
    }

    function showApp(user) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userID', user.id);
        localStorage.setItem('userName', user.nome);
        loginScreen.style.display = 'none';
        appContainer.style.display = 'block';

        toggleProductView('dashboard'); // Mostra a tela inicial (dashboard)
    }

    if (loginForm) {
        console.log("🎯 Listener de login foi adicionado!");
        //mudando para assincrono com fetch
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Impede o envio do formulário padrão
                
                const nomeValue = document.getElementById('username').value;
                const passwordValue = document.getElementById('password').value;

                //tentar fazer funcionar
                if (!nomeValue || !passwordValue) {
                    alert('Por favor, preencha o usuário e a senha.');
                    return;
                } else {
                    try {
                        const response = await fetch('http://localhost:3000/api/auth/login', {
                            method:'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                nome: nomeValue, //chave NOME para o backend
                                password: passwordValue,
                            })
                        });

                        const data = await response.json();

                        if(response.ok && data.success){
                            showApp(data.user);
                        } else {
                            alert(data.message || 'erro de autenticação, verifique seu nome e sua senha');
                        }
                    } catch (error){
                        console.error("falha na comunicação com a api", error);
                        alert('não foi possivel se conectar ao servidor, verifique se a api ainda está ativa...');
                    }
                }
            });
        }

        // Opcional: Verifica se o usuário já fez login (útil ao recarregar a página)
    function checkLoginStatus() {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        if (isLoggedIn) {
            loginScreen.style.display = 'none';
            appContainer.style.display = 'block';
        } else {
            loginScreen.style.display = 'flex'; // Mantém o login centralizado
            appContainer.style.display = 'none';
        }
    }

        // Chama a verificação ao iniciar
    checkLoginStatus();

        // Adiciona a funcionalidade de 'Sair' para limpar o estado de login
    const btnExit = document.querySelector('.btn-exit');
    if (btnExit) {
        btnExit.addEventListener('click', () => {
            localStorage.removeItem('isLoggedIn');
            location.reload(); // Recarrega a página, voltando para a tela de login
        });
    }
});
// -----------------------------------------------------------------
// 5. TROCA DE VISUALIZAÇÃO: LISTA vs FORMULÁRIO (TELA PRODUTOS)
// -----------------------------------------------------------------
const showFormBtn = document.getElementById('showAddProductForm');
const cancelFormBtn = document.getElementById('cancelAddProduct');
const listView = document.getElementById('product-list-view');
const formView = document.getElementById('product-form-view');

// Função para mostrar ou esconder o formulário
function toggleProductView(showForm) {
    if (showForm) {
        listView.style.display = 'none';
        formView.style.display = 'block';
        window.scrollTo(0, 0); // Opcional: rola para o topo da página
    } else {
        listView.style.display = 'block';
        formView.style.display = 'none';
    }
}

// Listener para o botão 'Adicionar Novo Produto'
if (showFormBtn) {
    showFormBtn.addEventListener('click', () => {
        toggleProductView(true);
    });
}

// Listener para o botão 'Cancelar'
if (cancelFormBtn) {
    cancelFormBtn.addEventListener('click', () => {
        toggleProductView(false);
    });
}

// Listener para o botão 'Salvar Produto' (apenas para demonstração)
const saveFormBtn = formView.querySelector('button[type="submit"]');
if (saveFormBtn) {
    saveFormBtn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Produto salvo com sucesso! (Funcionalidade de back-end não implementada)');
        // Aqui, em um sistema real, você enviaria os dados ao servidor.
        toggleProductView(false); // Retorna para a lista após salvar
    });
}
// -----------------------------------------------------------------
    // 6. TROCA DE VISUALIZAÇÃO: LISTA vs FORMULÁRIO (TELA ENTRADA DE ESTOQUE)
    // -----------------------------------------------------------------
    const showReceiptFormBtn = document.getElementById('showAddReceiptForm');
    const cancelReceiptFormBtn = document.getElementById('cancelAddReceipt');
    const receiptListView = document.getElementById('receipt-list-view');
    const receiptFormView = document.getElementById('receipt-form-view');

    // Função para alternar a exibição da lista e do formulário de recebimento
    function toggleReceiptView(showForm) {
        if (receiptListView && receiptFormView) {
            receiptListView.style.display = showForm ? 'none' : 'block';
            receiptFormView.style.display = showForm ? 'block' : 'none';
            if (showForm) {
                window.scrollTo(0, 0);
            }
        }
    }

    if (showReceiptFormBtn) {
        showReceiptFormBtn.addEventListener('click', () => {
            toggleReceiptView(true);
        });
    }

    if (cancelReceiptFormBtn) {
        cancelReceiptFormBtn.addEventListener('click', () => {
            toggleReceiptView(false);
        });
    }

    // Ação de Salvar (Apenas demonstração)
    const saveReceiptBtn = receiptFormView ? receiptFormView.querySelector('button[type="submit"]') : null;
    if (saveReceiptBtn) {
        saveReceiptBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Entrada de Estoque Registrada com sucesso! (Back-end não implementado)');
            toggleReceiptView(false);
        });
    }
    
    // -----------------------------------------------------------------
    // 7. FUNCIONALIDADE: ADICIONAR ITEM NO FORMULÁRIO DE ENTRADA
    // -----------------------------------------------------------------
    const addItemReceiptBtn = document.getElementById('addItemReceipt');
    const itemsReceivedList = document.getElementById('items-received-list');

    // Template para um novo campo de item (HTML literal)
    const newItemTemplate = `
        <div class="item-entry">
            <input type="text" placeholder="Produto (Ex: Parafuso A10)" class="item-input">
            <input type="number" placeholder="Qtd" class="item-input small-input" min="1">
            <input type="number" step="0.01" placeholder="Preço Unitário R$" class="item-input small-input" min="0">
            <button type="button" class="btn-small delete-btn"><i class="fas fa-times"></i></button>
        </div>
    `;

    // Função para adicionar o novo item
    function addItemEntry() {
        if (itemsReceivedList) {
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = newItemTemplate.trim();
            const newItem = tempDiv.firstChild;
            itemsReceivedList.appendChild(newItem);
            
            // Adiciona listener de exclusão ao novo botão
            newItem.querySelector('.delete-btn').addEventListener('click', removeItemEntry);
        }
    }

    // Função para remover o item
    function removeItemEntry(e) {
        if (e.target.closest('.item-entry')) {
            e.target.closest('.item-entry').remove();
        }
    }

    // Listener para o botão 'Adicionar Item'
    if (addItemReceiptBtn) {
        addItemReceiptBtn.addEventListener('click', addItemEntry);
    }
    
    // Adiciona listener de exclusão aos botões já existentes (do exemplo estático)
    if (itemsReceivedList) {
        itemsReceivedList.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', removeItemEntry);
        });
    }
    // -----------------------------------------------------------------
    // 8. TROCA DE VISUALIZAÇÃO: LISTA vs FORMULÁRIO (TELA SAÍDA DE ESTOQUE)
    // -----------------------------------------------------------------
    const showShipmentFormBtn = document.getElementById('showAddShipmentForm');
    const cancelShipmentFormBtn = document.getElementById('cancelAddShipment');
    const shipmentListView = document.getElementById('shipment-list-view');
    const shipmentFormView = document.getElementById('shipment-form-view');

    // Função para alternar a exibição da lista e do formulário de saída
    function toggleShipmentView(showForm) {
        if (shipmentListView && shipmentFormView) {
            shipmentListView.style.display = showForm ? 'none' : 'block';
            shipmentFormView.style.display = showForm ? 'block' : 'none';
            if (showForm) {
                window.scrollTo(0, 0);
            }
        }
    }

    if (showShipmentFormBtn) {
        showShipmentFormBtn.addEventListener('click', () => {
            toggleShipmentView(true);
        });
    }

    if (cancelShipmentFormBtn) {
        cancelShipmentFormBtn.addEventListener('click', () => {
            toggleShipmentView(false);
        });
    }

    // Ação de Salvar (Apenas demonstração)
    const saveShipmentBtn = shipmentFormView ? shipmentFormView.querySelector('button[type="submit"]') : null;
    if (saveShipmentBtn) {
        saveShipmentBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Saída de Estoque Registrada com sucesso! (Back-end não implementado)');
            toggleShipmentView(false);
        });
    }
    
    // -----------------------------------------------------------------
    // 9. FUNCIONALIDADE: ADICIONAR ITEM NO FORMULÁRIO DE SAÍDA
    // -----------------------------------------------------------------
    const addItemShipmentBtn = document.getElementById('addItemShipment');
    const itemsShipmentList = document.getElementById('items-shipment-list');

    // Template para um novo campo de item (Similar ao de Entrada, mas sem o campo de preço de custo)
    const newShipmentItemTemplate = `
        <div class="item-entry">
            <input type="text" placeholder="Produto (Ex: Parafuso A10)" class="item-input">
            <input type="number" placeholder="Qtd" class="item-input small-input" min="1">
            <button type="button" class="btn-small delete-btn remove-shipment-item"><i class="fas fa-times"></i></button>
        </div>
    `;

    // Função para adicionar o novo item de saída
    function addItemShipmentEntry() {
        if (itemsShipmentList) {
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = newShipmentItemTemplate.trim();
            const newItem = tempDiv.firstChild;
            itemsShipmentList.appendChild(newItem);
            
            // Adiciona listener de exclusão ao novo botão
            newItem.querySelector('.remove-shipment-item').addEventListener('click', removeShipmentItemEntry);
        }
    }

    // Função para remover o item de saída
    function removeShipmentItemEntry(e) {
        if (e.target.closest('.item-entry')) {
            e.target.closest('.item-entry').remove();
        }
    }

    // Listener para o botão 'Adicionar Item' de Saída
    if (addItemShipmentBtn) {
        addItemShipmentBtn.addEventListener('click', addItemShipmentEntry);
    }
    
    // Adiciona listener de exclusão aos botões já existentes (do exemplo estático)
    if (itemsShipmentList) {
        itemsShipmentList.querySelectorAll('.remove-shipment-item').forEach(btn => {
            btn.addEventListener('click', removeShipmentItemEntry);
        });
    }
// -----------------------------------------------------------------
    // 10. TROCA DE VISUALIZAÇÃO: LISTA vs FORMULÁRIO (TELA FORNECEDORES)
    // -----------------------------------------------------------------
    const showSupplierFormBtn = document.getElementById('showAddSupplierForm');
    const cancelSupplierFormBtn = document.getElementById('cancelAddSupplier');
    const supplierListView = document.getElementById('supplier-list-view');
    const supplierFormView = document.getElementById('supplier-form-view');

    // Função para alternar a exibição da lista e do formulário de fornecedor
    function toggleSupplierView(showForm) {
        if (supplierListView && supplierFormView) {
            supplierListView.style.display = showForm ? 'none' : 'block';
            supplierFormView.style.display = showForm ? 'block' : 'none';
            if (showForm) {
                window.scrollTo(0, 0);
            }
        }
    }

    if (showSupplierFormBtn) {
        showSupplierFormBtn.addEventListener('click', () => {
            toggleSupplierView(true);
        });
    }

    if (cancelSupplierFormBtn) {
        cancelSupplierFormBtn.addEventListener('click', () => {
            toggleSupplierView(false);
        });
    }

    // Ação de Salvar (Apenas demonstração)
    const saveSupplierBtn = supplierFormView ? supplierFormView.querySelector('button[type="submit"]') : null;
    if (saveSupplierBtn) {
        saveSupplierBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Fornecedor Cadastrado com sucesso! (Back-end não implementado)');
            toggleSupplierView(false);
        });
    }
// -----------------------------------------------------------------
    // 11. FUNCIONALIDADE: GERAR RELATÓRIO DE MOVIMENTAÇÃO COM FILTRO
    // -----------------------------------------------------------------
    const generateReportBtn = document.querySelector('.generate-report-btn');

    if (generateReportBtn) {
        generateReportBtn.addEventListener('click', () => {
            const dateStart = document.getElementById('date-start').value;
            const dateEnd = document.getElementById('date-end').value;

            if (dateStart && dateEnd) {
                alert(`Relatório de Movimentação gerado para o período:\nDE: ${dateStart}\nATÉ: ${dateEnd}\n\n(A funcionalidade de geração de dados não está implementada no front-end)`);
            } else {
                alert('Por favor, selecione as datas de início e fim.');
            }
        });
    }