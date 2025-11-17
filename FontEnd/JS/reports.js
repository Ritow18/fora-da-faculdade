// relatório de movimentação
export function initReports(){
    const generateReportBtn = document.querySelector('.generate-report-btn');
    if(!generateReportBtn) return;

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
