import { defineNitroConfig } from 'nitropack/config'

export default defineNitroConfig({
  // Force nitro to use Node.js preset which uses IncomingMessage
  preset: 'node-server',
  
  // This configuration helps reproduce the IncomingMessage vs Request issue
  experimental: {
    wasm: false,
  },
  
  // Ensure compatibility date that might trigger the issue
  compatibilityDate: '2025-09-20',
})