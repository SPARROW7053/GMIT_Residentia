import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // Ensure .jsx is resolved before .js so JSX files always win ambiguous imports
    extensions: ['.jsx', '.js', '.ts', '.tsx', '.json'],
  },
  server: {
    port: 5173,
  },
})
