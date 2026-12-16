import { Capacitor } from '@capacitor/core';

// Backend (funciones de Vercel en /api).
// - En la web desplegada usamos rutas relativas (mismo dominio).
// - En la app nativa (Capacitor) y en `npm run dev` no hay backend local,
//   así que apuntamos al despliegue de producción.
// Se puede sobrescribir con la variable de entorno VITE_API_BASE.
const PRODUCTION_API = 'https://ladocta.vercel.app';

const API_BASE =
  import.meta.env.VITE_API_BASE ??
  (Capacitor.isNativePlatform() || import.meta.env.DEV ? PRODUCTION_API : '');

export const apiUrl = (path) => `${API_BASE}${path}`;
