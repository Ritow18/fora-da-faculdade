// Nome e versão do banco
const DB_NAME = "HoneyCombDB";
const DB_VERSION = 1;
let db = null;
    
// 1. Abrir / Criar DB
export function openDatabase() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onerror = () => reject(request.error);

        request.onsuccess = () => {
            db = request.result;
            console.log("IndexedDB conectado!");
            resolve(db);
        };

        request.onupgradeneeded = (event) => {
            db = event.target.result;

            if (!db.objectStoreNames.contains("produtos"))
                db.createObjectStore("produtos", { keyPath: "id", autoIncrement: true });

            if (!db.objectStoreNames.contains("entradas"))
                db.createObjectStore("entradas", { keyPath: "id", autoIncrement: true });

            if (!db.objectStoreNames.contains("saidas"))
                db.createObjectStore("saidas", { keyPath: "id", autoIncrement: true });

            if (!db.objectStoreNames.contains("usuarios"))
                db.createObjectStore("usuarios", { keyPath: "ID_funcionario" });

            console.log("IndexedDB atualizado!");
        };
    });
}

// 2. Funções CRUD genéricas
export function addData(storeName, data) {
    return new Promise((resolve, reject) => {
        const tx = db.transaction([storeName], "readwrite");
        tx.objectStore(storeName).add(data).onsuccess = () => resolve(true);
        tx.onerror = () => reject(tx.error);
    });
}

export function getAllData(storeName) {
    return new Promise((resolve, reject) => {
        const tx = db.transaction([storeName], "readonly");
        const req = tx.objectStore(storeName).getAll();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

export function updateData(storeName, data) {
    return new Promise((resolve, reject) => {
        const tx = db.transaction([storeName], "readwrite");
        tx.objectStore(storeName).put(data).onsuccess = () => resolve(true);
        tx.onerror = () => reject(tx.error);
    });
}

export function deleteData(storeName, id) {
    return new Promise((resolve, reject) => {
        const tx = db.transaction([storeName], "readwrite");
        tx.objectStore(storeName).delete(id).onsuccess = () => resolve(true);
        tx.onerror = () => reject(tx.error);
    });
}
