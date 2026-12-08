# GifFinder

Buscador de GIFs hecho con **React + TypeScript + Vite**, la **API de GIPHY** y **PWA** (se puede instalar en el celular).

## Qué hace

- Ingreso simulado (cualquier correo válido y contraseña de mínimo 6 caracteres)
- Ruta protegida `/gifs`
- Tendencias, buscador con debounce y atajos
- Copia el enlace del GIF al tocarlo
- Instalable y con caché para usar sin conexión

## Cómo ejecutarlo

Requiere Node.js 20.19+ o 22.12+.

```bash
npm install
cp .env.example .env      # Windows PowerShell: Copy-Item .env.example .env
# Abre .env y pega tu API key en VITE_GIPHY_API_KEY
npm run dev
```

La API key es gratuita: https://developers.giphy.com/dashboard/

Para probar la PWA: `npm run build` y luego `npm run preview`.

## Patrón de diseño

Contenedor / Presentacional + Custom Hooks + capa de servicios con Adapter.

## Publicar en Vercel

Importa el repositorio y agrega en **Environment Variables**:
`VITE_GIPHY_API_KEY` y `VITE_GIPHY_BASE_URL` (`https://api.giphy.com/v1/gifs`).

---
Proyecto basado en la plantilla y la guía del Prof. Edwin Rozo Gómez.
