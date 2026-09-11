import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // (or your framework's plugin)
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 👈 This links Tailwind directly into the Vite build engine
  ],
})
