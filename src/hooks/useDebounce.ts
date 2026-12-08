import { useEffect, useState } from 'react'

// Devuelve `value` solo cuando el usuario deja de cambiarlo durante `delay` ms.
// Evita disparar una petición a Giphy por cada tecla.
export const useDebounce = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timeoutId = setTimeout(() => setDebouncedValue(value), delay)

    // Limpieza: si `value` cambia antes de tiempo, cancelamos el temporizador anterior.
    return () => clearTimeout(timeoutId)
  }, [value, delay])

  return debouncedValue
}
