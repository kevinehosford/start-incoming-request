import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/api/demo-names')({
  server: {
    handlers: {
      GET: ({ request }) => {
        // This will trigger the "TypeError: request.headers.get is not a function" error
        // because Nitro passes IncomingMessage instead of Request object
        try {
          const acceptHeader = request.headers.get('Accept')
          const userAgent = request.headers.get('User-Agent')
          
          console.log('Accept header:', acceptHeader)
          console.log('User-Agent:', userAgent)
          
          return new Response(JSON.stringify({
            names: ['Alice', 'Bob', 'Charlie'],
            headers: {
              accept: acceptHeader,
              userAgent: userAgent
            }
          }), {
            headers: {
              'Content-Type': 'application/json',
            },
          })
        } catch (error) {
          console.error('Error accessing headers:', error)
          return new Response(JSON.stringify({
            error: error.message,
            names: ['Alice', 'Bob', 'Charlie']
          }), {
            status: 500,
            headers: {
              'Content-Type': 'application/json',
            },
          })
        }
      },
    },
  },
})
