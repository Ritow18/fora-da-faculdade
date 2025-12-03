// relatório de movimentação
const node_api = "http://localhost:3000";
let resultadosEncontrados = [];
let pagina = 1;
let itensPorPagina = 12;
const popup = document.getElementById('popupResultados');
const lista = document.getElementById('listaResultados');
const paginaAtual = document.getElementById('paginaAtual');

export function initReports(){
    const generateReportBtn = document.querySelector('.generate-report-btn');
    
    const checkNaoMov = document.getElementById('checkboxNaoMov');
    const filtrosNormais = document.getElementById('filtrosNormais');
    const diasSemMovContainer = document.getElementById('diasSemMovContainer');

    const dataInicio = document.getElementById('date-start');
    const dataFim = document.getElementById('date-end');
    const diasSemMov = document.getElementById('diasSemMov');

    const popup = document.getElementById("popupResultados");
    const lista = document.getElementById("listaResultados");
    const paginaAtual = document.getElementById("paginaAtual");
    const btnAnterior = document.getElementById("btnAnterior");
    const btnProximo = document.getElementById("btnProximo");
    const btnFechar = document.querySelectorAll(".fecharPopup");    

    if(!generateReportBtn) return;

    // função responsavel para exibir ou ocultar os inputs
    checkNaoMov.addEventListener("change",() =>{
        if(checkNaoMov.checked){
            // input numerico
            diasSemMovContainer.style.display = "block";
            filtrosNormais.style.opacity = "0.3";
            filtrosNormais.style.pointerEvents = "none"; //desativa a opção de clicar
        } else {
            diasSemMovContainer.style.display = "none";
            filtrosNormais.style.opacity = "1";
            filtrosNormais.style.pointerEvents = "auto";
        }
    });

    //pega os valores
    function relatorioValores(){
        if(checkNaoMov.checked){
            const dias = parseInt(diasSemMov.value);

            return{
                tipo: "naoMovimentados",
                diasSemMov:dias
            };

        }else{
            return{
                tipo:"periodo",
                dataInicio:dataInicio.value,
                dataFim:dataFim.value
            };
        }
    } 
    //requisição
    generateReportBtn.addEventListener("click",()=>{
        const dados = relatorioValores();

        // validação
        if (dados.tipo === "naoMovimentados") {
            if (!dados.diasSemMov || isNaN(dados.diasSemMov) || dados.diasSemMov <= 0) {
                alert("Informe corretamente os dias sem movimentação.");
                return;
            }
        } else {
            if (!dados.dataInicio || !dados.dataFim) {
                alert("Informe data inicial e data final.");
                return;
            }
        }

        fetch(`${node_api}/api/get-movimentacoes`,{
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(dados)
        })
        .then(r=>r.json())
        .then(resp => {

            if (!resp.success) {
                alert(resp.message || "Erro ao gerar relatório.");
                return;
            }

            abrirPopup(resp.resultado);
        })
        .catch(err => console.error('Erro na requisição',err));
    });

    btnFechar.forEach(btn =>{
        btn.onclick = () => {
            popup.classList.add('hidden');
        };
    });     

    btnAnterior.onclick = () => {
        if (pagina > 1){
            pagina--;
            renderizarPagina();
        }
    };

    btnProximo.onclick = () => {
        const max = Math.ceil(resultadosEncontrados.length / itensPorPagina);
        if (pagina < max){
            pagina++;
            renderizarPagina();
        }
    };

    function formatarData(dataRaw) {
        if (!dataRaw) return "—";

        const d = new Date(dataRaw);

        if (isNaN(d.getTime())) return "—"; // caso seja inválida

            return d.toLocaleString("pt-BR", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            });
    }


    function abrirPopup(dados){
        resultadosEncontrados = dados;
        pagina = 1;
        renderizarPagina();
        popup.classList.remove("hidden");
    }

    function renderizarPagina() {
    lista.innerHTML = "";

    const inicio = (pagina - 1) * itensPorPagina;
    const fim = inicio + itensPorPagina;

    const paginaItens = resultadosEncontrados.slice(inicio, fim);

    paginaItens.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("itemLinha");
        let unid_medidaOriginal = item.Unid_medida;
        let Unid_medida = unid_medidaOriginal.toUpperCase();
        let dataMov;

        if (item.Data_entrada || item.Data_saida) {
            dataMov = formatarData(item.Data_entrada || item.Data_saida);
        } else {
            dataMov = item.Ultima_atualizacao + " dias parado";
        }

        div.innerHTML = `
            <p><strong>${item.Nome_item}</strong></p>
            <p>Qtd: ${item.Quantidade}  Unid_medida: ${Unid_medida}</p>
            <p>Grupo: ${item.Grupo} SubGrupo: ${item.SubGrupo} </p>
            <p>Data: ${dataMov}</p>
        `;

        lista.appendChild(div);
    });

    paginaAtual.textContent = pagina;

    const max = Math.ceil(resultadosEncontrados.length / itensPorPagina);

    btnAnterior.disabled = (pagina === 1);
    btnProximo.disabled = (pagina === max || pagina === 0);
    
    }
}

