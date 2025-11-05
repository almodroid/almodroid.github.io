import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'dashboard'>('home')

  return (
    <div className="app">
      <header className="app-header">
        <h1>AFP</h1>
        <nav>
          <button onClick={() => setCurrentPage('home')}>Home</button>
          <button onClick={() => setCurrentPage('dashboard')}>Dashboard</button>
        </nav>
      </header>

      <main className="app-main">
        {currentPage === 'home' && <Home />}
        {currentPage === 'dashboard' && <Dashboard />}
      </main>

      <footer className="app-footer">
        <p>&copy; 2025 Advanced Freelancers Portal. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
