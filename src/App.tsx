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

    // Calculate background image height to enable proper scrolling
    const img = new Image()
    img.src = '/fillerImage.png'
    img.onload = () => {
      const aspectRatio = img.naturalHeight / img.naturalWidth
      const viewportWidth = window.innerWidth
      const calculatedHeight = viewportWidth * aspectRatio
      
      // Set the app height to match the background image
      const appElement = document.querySelector('.app') as HTMLElement
      if (appElement) {
        appElement.style.minHeight = `${calculatedHeight}px`
      }
    }

    // Recalculate on window resize
    const handleResize = () => {
      const img = new Image()
      img.src = '/fillerImage.png'
      img.onload = () => {
        const aspectRatio = img.naturalHeight / img.naturalWidth
        const viewportWidth = window.innerWidth
        const calculatedHeight = viewportWidth * aspectRatio
        
        const appElement = document.querySelector('.app') as HTMLElement
        if (appElement) {
          appElement.style.minHeight = `${calculatedHeight}px`
        }
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="app">
      <header className="header">
        <div className="header-container">
          <div className="logo">
            <h1>5-QATM</h1>
          </div>
          <nav className="nav-menu">
            <button className="nav-button" data-section="home">Home</button>
            <button className="nav-button" data-section="about">About</button>
            <button className="nav-button" data-section="services">Services</button>
            <button className="nav-button" data-section="contact">Contact</button>
          </nav>
        </div>
        {isFirebaseInitialized && (
          <p className="status"></p>
        )}
      </header>
    </div>
  )
}

export default App

