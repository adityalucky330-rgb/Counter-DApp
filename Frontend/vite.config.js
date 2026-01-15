import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { NodeGlobalsPolyfillPlugin } from '@esbuild-plugins/node-globals-polyfill'
import { NodeModulesPolyfillPlugin } from '@esbuild-plugins/node-modules-polyfill'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
    ],
    resolve: {
        alias: {
            stream: 'stream-browserify',
            buffer: 'buffer',
            util: 'util',
        },
    },
    define: {
        // Critical: Properly inject process for production builds
        'process.env': JSON.stringify({}),
        'process.version': JSON.stringify(''),
        'process.versions': JSON.stringify({}),
        global: 'globalThis',
        process: JSON.stringify({
            env: {},
            version: '',
            versions: {}
        }),
    },
    server: {
        port: 5173,
        host: true,
    },
    optimizeDeps: {
        esbuildOptions: {
            define: {
                global: 'globalThis',
            },
            plugins: [
                NodeGlobalsPolyfillPlugin({
                    process: true,
                    buffer: true,
                }),
                NodeModulesPolyfillPlugin(),
            ],
        },
    },
    build: {
        rollupOptions: {
            plugins: [],
        },
        commonjsOptions: {
            transformMixedEsModules: true,
        },
    },
})
