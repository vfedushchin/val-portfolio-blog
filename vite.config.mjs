import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const entry = (path) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        portfolio: entry('./index.html'),
        blog: entry('./blog/index.html'),
        workflowForms: entry('./blog/reorderable-workflow-forms/index.html'),
      },
    },
  },
})
