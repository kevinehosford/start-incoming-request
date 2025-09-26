import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import logo from '../logo.svg'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  const [response, setResponse] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const callDemoNames = async () => {
    setLoading(true)
    try {
      const result = await fetch('/api/demo-names')
      const data = await result.json()
      setResponse(data)
    } catch (error) {
      setResponse({ error: error.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="text-center">
      <header className="min-h-screen flex flex-col items-center justify-center bg-[#282c34] text-white text-[calc(10px+2vmin)]">
        <img
          src={logo}
          className="h-[40vmin] pointer-events-none animate-[spin_20s_linear_infinite]"
          alt="logo"
        />
        <p>
          Edit <code>src/routes/index.tsx</code> and save to reload.
        </p>
        
        <div className="mt-8 p-4 bg-gray-800 rounded">
          <button 
            onClick={callDemoNames} 
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-4 py-2 rounded"
          >
            {loading ? 'Loading...' : 'Test Headers Error'}
          </button>
          
          {response && (
            <div className="mt-4 text-left">
              <h3 className="text-lg mb-2">Response:</h3>
              <pre className="bg-gray-900 p-2 rounded text-sm overflow-auto">
                {JSON.stringify(response, null, 2)}
              </pre>
            </div>
          )}
        </div>

        <a
          className="text-[#61dafb] hover:underline"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <a
          className="text-[#61dafb] hover:underline"
          href="https://tanstack.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn TanStack
        </a>
      </header>
    </div>
  )
}
