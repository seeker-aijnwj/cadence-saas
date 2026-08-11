import { useState, useEffect } from 'react'

/**
 * Hook générique de persistance localStorage.
 * Réutilisable par tous les modules (cycle, budget, etc.)
 * Préfixe commun "cadence:" pour éviter les collisions entre modules.
 */
export function useLocalStorage(key, valeurInitiale) {
  const cle = `cadence:${key}`

  const [valeur, setValeur] = useState(() => {
    try {
      const item = window.localStorage.getItem(cle)
      return item ? JSON.parse(item) : valeurInitiale
    } catch {
      return valeurInitiale
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(cle, JSON.stringify(valeur))
    } catch {
      // stockage indisponible (navigation privée, quota...) — on ignore silencieusement
    }
  }, [cle, valeur])

  return [valeur, setValeur]
}
