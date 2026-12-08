// Lee las variables de entorno UNA sola vez y falla rápido si falta alguna.
// El resto de la app importa `env` y nunca toca import.meta.env directamente.

const getEnvVar = (key: keyof ImportMetaEnv): string => {
  const value = import.meta.env[key]

  if (!value) {
    throw new Error(`Falta la variable de entorno ${key}. Revisa tu archivo .env`)
  }

  return value
}

export const env = {
  giphyApiKey: getEnvVar('VITE_GIPHY_API_KEY'),
  giphyBaseUrl: getEnvVar('VITE_GIPHY_BASE_URL'),
}
