/// <reference types="vite/client" />

// Le decimos a TypeScript qué variables de entorno existen y de qué tipo son.
// Así obtenemos autocompletado y errores si escribimos mal un nombre.
interface ImportMetaEnv {
  readonly VITE_GIPHY_API_KEY: string
  readonly VITE_GIPHY_BASE_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
