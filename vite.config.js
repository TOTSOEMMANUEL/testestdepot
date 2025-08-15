import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import vue from '@vitejs/plugin-vue';

import ViteVuetifyPlugin from 'vite-plugin-vuetify';

export default defineConfig({
    plugins: [
      vue({
        template:{
            transformAssetUrls:{
                base: null,
                includeAbsolute:false,
            },
        },
    }),
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        ViteVuetifyPlugin(),
    ],
    resolve: {
        alias: {
          '@': '/resources/js', // Exemple d'alias
        },
      },
});
