// FrontEnd/Js/utils.js
export async function apiFetch(url, opts = {}){
    try {
        const res = await fetch(url, opts);
        if(!res.ok) throw { status: res.status, body: await res.text() };
        return await res.json();
    }catch(err){
        console.error('apiFetch error:', err);
        throw err;
    }
}
export function qs(selector, root = document){ return root.querySelector(selector); }
export function qsa(selector, root = document){ return Array.from(root.querySelectorAll(selector)); }
