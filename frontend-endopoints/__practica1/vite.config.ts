import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// El puerto tiene que coincidir con allow_origins de main.py (CORS).
export default defineConfig({
  plugins: [react()],
  server: { port: 5174, strictPort: true },
})
