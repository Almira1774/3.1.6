import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
 server: {
    host: '127.0.0.1', // Строго привязываем к чистому IP-адресу
    port: 3000,        // Меняем порт на стандартный 3000, чтобы разгрузить старый 5173
  }
})
