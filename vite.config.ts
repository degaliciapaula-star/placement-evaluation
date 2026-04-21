import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  server: {
    port: 3001, // Use a different port than the TOEFL app
  },
});
