// Dirección de la API del back-end.
// - En desarrollo: tu servidor local (npm run dev dentro de backend/).
// - En producción: se toma de frontend/.env.production (VITE_API_URL).
export const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
