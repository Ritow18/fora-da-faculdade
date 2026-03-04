const node_api = "http://localhost:3000";
export function initProducts() {
    const showFormBtn = document.getElementById('showAddProductForm');

    if (showFormBtn) {
        showFormBtn.addEventListener('click', () => {
            document.querySelectorAll('.page-content').forEach(p => p.classList.remove('active-page'));
            const entradaPage = document.getElementById('entrada');
            if (entradaPage) entradaPage.classList.add('active-page');

            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('data-page') === 'entrada') item.classList.add('active');
            });

            const showReceiptBtn = document.getElementById('showAddReceiptForm');
            if (showReceiptBtn) showReceiptBtn.click();
        });
    }

    loadAlmoxarifadoTable();
}

function loadAlmoxarifadoTable() {
    const tbody = document.getElementById('almoxarifado-tbody');
    const emptyMsg = document.getElementById('table-empty');
    const searchInput = document.getElementById('global-search');

    let page = 1;
    const pageSize = 50;
    let fullData = [];

    // buscar todos os itens
    fetch(`${node_api}/api/get-all-items`)
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                fullData = data.resultado || data ||[];
                renderPage();
            }
        })
        .catch(err => console.error("Erro ao carregar itens:", err));

    // filtro local
    searchInput?.addEventListener("input", () => {
        page = 1;
        renderPage();
    });

    // paginação
    document.getElementById("prev-page").addEventListener("click", () => {
        if (page > 1) { page--; renderPage(); }
    });

    document.getElementById("next-page").addEventListener("click", () => {
        const maxPage = Math.ceil(filtered().length / pageSize);
        if (page < maxPage) { page++; renderPage(); }
    });

    function filtered() {
        const q = searchInput.value.trim().toLowerCase();
        if (!q) return fullData;
        return fullData.filter(item =>
            item.Nome_item.toLowerCase().includes(q) ||
            String(item.ID_item).includes(q)
        );
    }

    function renderPage() {
        const data = filtered();

        if (data.length === 0) {
            tbody.innerHTML = "";
            emptyMsg.style.display = "";
            document.getElementById("page-indicator").textContent = "0 / 0";
            return;
        }

        emptyMsg.style.display = "none";

        const maxPage = Math.ceil(data.length / pageSize);
        const start = (page - 1) * pageSize;
        const slice = data.slice(start, start + pageSize);

        tbody.innerHTML = slice.map(row => `
            <tr>
                <td>${row.ID_item}</td>
                <td>${row.Nome_item}</td>
                <td>${row.Quantidade}</td>
                <td>${row.Unid_medida}</td>
                <td>${row.Local || ""}</td>
                <td>${row.Setor || ""}</td>
                <td>${row.Grupo || ""}</td>
                <td>${row.SubGrupo || ""}</td>
                <td>${row.Ultima_atualizacao}</td>
            </tr>
        `).join("");

        document.getElementById("page-indicator").textContent = `${page} / ${maxPage}`;
    }
}
