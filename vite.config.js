import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // ignore backend files and large folders that may cause unnecessary restarts
      ignored: [
        // backend and build artifacts
        '**/../backend/**',
        '**/../backend/**/**',
        '**/backend/**',
        '**/backend/**/**',
        '**/dist/**',
        '**/build/**',

        // node/git/editor temp files
        '**/node_modules/**',
        '**/.git/**',
        '**/.idea/**',
        '**/.vscode/**',
        '**/*.log',
        '**/*.sqlite',
        '**/*.db',

        // OS/editor swap and temp files
        '**/*~',
        '**/.DS_Store',
        '**/.#*',
        '**/#*#',
        '**/.~*',
        '**/*.swp',
        '**/*.swo',
        '**/*.tmp',
        '**/*.temp',

        // common cache and lock files
        '**/yarn.lock',
        '**/package-lock.json',
        '**/pnpm-lock.yaml',
        '**/.cache/**',

        // public/static assets (changed intentionally by workflow)
        '**/public/**',
        '**/assets/**'
      ]
      ,
      // reduce duplicate events from editors that write files in multiple steps
      // chokidar option: wait for file writes to finish before emitting change
      awaitWriteFinish: {
        stabilityThreshold: 200,
        pollInterval: 100
      }
    }
    ,
    // disable HMR to avoid automatic reload loops while developing
    // (useful if file-writer/formatter causes frequent writes). You can re-enable HMR later.
    hmr: false
  }
})
