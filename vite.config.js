import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ⚠️ IMPORTANT : remplacez "cadence" par le NOM EXACT de votre dépôt GitHub.
// Exemple : si votre repo est https://github.com/votre-user/cadence-app
// alors base doit être '/cadence-app/'
export default defineConfig({
  plugins: [react()],
  base: '/cadence/',
})
