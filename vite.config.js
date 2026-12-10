import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          includeDependenciesRecursively: false,
          groups: [
            { name: 'chart-vendor', test: /node_modules[/\\](chart\.js|react-chartjs-2|@kurkle[/\\]color)[/\\]/ },
            { name: 'router-vendor', test: /node_modules[/\\](react-router(?:-dom)?|react-dom|react|scheduler)[/\\]/ },
          ],
        },
      },
    },
  },
})
