import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // Tell Vue compiler that singha-* tags are custom elements (not Vue components)
          isCustomElement: (tag) => tag.startsWith('singha-'),
        },
      },
    }),
  ],
  server: {
    port: 5174,
  },
  preview: {
    port: 5174,
  },
});
