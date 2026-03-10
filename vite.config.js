import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/samurai-arsenal/',
  test: {
globals: true,
environment: 'jsdom',
setupFiles: './src/setupTests.js', 
  }
});
