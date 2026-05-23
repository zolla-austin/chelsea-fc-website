import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        news: resolve(__dirname, 'news.html'),
        match: resolve(__dirname, 'match.html'),
        squad: resolve(__dirname, 'squad.html')
      }
    }
  }
})
