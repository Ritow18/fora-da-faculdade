import { openDatabase } from "../db/indexedDB.js";
import { getAllData, deleteData } from "../db/indexedDB.js";
const node_api = "http://localhost:3000";

export async function syncOfflineData() {

// 1 — sincronizar ENTRADAS
const entradasPendentes = await getAllData("entradas");

for (const entrada of entradasPendentes) {

    const payload = { itens: [entrada] };  // AGORA SIM!

    try {
        const r = await fetch(`${node_api}/api/add-item`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (r.ok) {
            await deleteData("entradas", entrada.id);
            console.log("Entrada sincronizada:", entrada);
        }
    } catch (err) {
        console.warn("Conexão ainda offline (entradas)");
    }
}


    // 2 — sincronizar SAIDAS
    const saidasPendentes = await getAllData("saidas");

    for (const saida of saidasPendentes) {
        try {
            const r = await fetch(`${node_api}/api/remove-item`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(saida)
            });

            if (r.ok) {
                await deleteData("saidas", saida.id);
                console.log("Saída sincronizada:", saida);
            }
        } catch (err) {
            console.warn("Conexão ainda offline (saídas)");
        }
    }
}
