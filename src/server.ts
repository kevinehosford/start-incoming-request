/**
 * Server entry point that will reproduce the IncomingMessage vs Request error
 */
import handler from '@tanstack/react-start/server-entry'

export default {
  fetch(request: Request) {
    // This will fail because Nitro passes IncomingMessage, not Request
    console.log('DEBUG: Request object type:', typeof request)
    console.log('DEBUG: Request constructor:', request?.constructor?.name)
    console.log('DEBUG: Request headers type:', typeof request?.headers)
    console.log('DEBUG: Headers.get exists:', typeof request?.headers?.get)
    
    return handler.fetch(request)
  },
}