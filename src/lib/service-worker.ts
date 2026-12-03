// Registrazione del service worker (public/sw.js), inline in ogni pagina dal layout comune. Facoltativa: senza
// JavaScript o senza supporto il sito funziona identico, solo senza lettura offline.
// scripts/check-dist.ts accetta questo script in ogni pagina, carattere per carattere.

export const SERVICE_WORKER_SCRIPT = `if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});`;
