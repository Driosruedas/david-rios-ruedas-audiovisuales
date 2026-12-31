import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const page = (path) => resolve(import.meta.dirname, path, 'index.html')

export default defineConfig({
    base: './',
    build: {
        rollupOptions: {
            // Cada página nueva hay que añadirla aquí y en public/sitemap.xml
            input: {
                main: page('.'),
                arquitectura: page('video-para-arquitectos'),
                cosmetica: page('video-para-marcas-de-cosmetica'),
                saas: page('video-para-saas'),
                producto: page('video-de-producto-3d'),
                deporte: page('video-promocional-deportivo'),
            },
        },
    },
})
