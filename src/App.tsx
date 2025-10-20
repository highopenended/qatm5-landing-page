import { useEffect, useState } from 'react'
import { analytics } from './config/firebase'

function App() {
  const [isFirebaseInitialized, setIsFirebaseInitialized] = useState(false)

  useEffect(() => {
    // Firebase is initialized on import
    if (analytics) {
      setIsFirebaseInitialized(true)
      console.log('Firebase Analytics initialized')
    }
  }, [])

  return (
    <div className="app">
      <header className="header">
        <h1>QATM Landing Page</h1>
        <p>Vite + React + TypeScript + Firebase</p>
        {isFirebaseInitialized && (
          <p className="status">✓ Firebase Connected</p>
        )}
      </header>
    </div>
  )
}

export default App

