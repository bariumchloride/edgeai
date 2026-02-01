import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import Week1 from './pages/Week1'
import Week2 from './pages/Week2'
import Week3 from './pages/Week3'
import Week4 from './pages/Week4'
import P2Week1 from './pages/P2Week1'
import P2Week2 from './pages/P2Week2'
import P2Week3 from './pages/P2Week3'
import P2Week4 from './pages/P2Week4'
import P3Week1 from './pages/P3Week1'
import P3Week2 from './pages/P3Week2'
import P3Week3 from './pages/P3Week3'
import P3Week4 from './pages/P3Week4'
import Phase1Overview from './pages/Phase1Overview'
import Phase2Overview from './pages/Phase2Overview'
import Phase3Overview from './pages/Phase3Overview'
import Phase4Overview from './pages/Phase4Overview'
import P4Week1 from './pages/P4Week1'
import P4Week2 from './pages/P4Week2'
import P4Week3 from './pages/P4Week3'
import P4Week4 from './pages/P4Week4'

function App() {
  const [sidebarVisible, setSidebarVisible] = useState(true)

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible)
  }

  return (
    <div className={`app-container ${sidebarVisible ? 'sidebar-visible' : 'sidebar-hidden'}`}>
      <button
        className={`sidebar-toggle ${sidebarVisible ? 'active' : ''}`}
        onClick={toggleSidebar}
        aria-label={sidebarVisible ? 'Hide Sidebar' : 'Show Sidebar'}
      >
        {sidebarVisible ? '✕' : '☰'}
      </button>

      <Sidebar isVisible={sidebarVisible} />

      <main className={`main-content ${sidebarVisible ? 'sidebar-open' : 'sidebar-closed'}`}>
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Phase Overviews */}
          <Route path="/phase1" element={<Phase1Overview />} />
          <Route path="/phase2" element={<Phase2Overview />} />
          <Route path="/phase3" element={<Phase3Overview />} />

          {/* Phase 1: Embedded C */}
          <Route path="/phase1/week1" element={<Week1 />} />
          <Route path="/phase1/week2" element={<Week2 />} />
          <Route path="/phase1/week3" element={<Week3 />} />
          <Route path="/phase1/week4" element={<Week4 />} />

          {/* Phase 2: Modern C++ */}
          <Route path="/phase2/week1" element={<P2Week1 />} />
          <Route path="/phase2/week2" element={<P2Week2 />} />
          <Route path="/phase2/week3" element={<P2Week3 />} />
          <Route path="/phase2/week4" element={<P2Week4 />} />

          {/* Phase 3: Hardware Integration */}
          <Route path="/phase3/week1" element={<P3Week1 />} />
          <Route path="/phase3/week2" element={<P3Week2 />} />
          <Route path="/phase3/week3" element={<P3Week3 />} />
          <Route path="/phase3/week4" element={<P3Week4 />} />

          {/* Phase 4: Safe Edge AI */}
          <Route path="/phase4" element={<Phase4Overview />} />
          <Route path="/phase4/week1" element={<P4Week1 />} />
          <Route path="/phase4/week2" element={<P4Week2 />} />
          <Route path="/phase4/week3" element={<P4Week3 />} />
          <Route path="/phase4/week4" element={<P4Week4 />} />

          {/* Legacy routes */}
          <Route path="/week1" element={<Week1 />} />
          <Route path="/week2" element={<Week2 />} />
          <Route path="/week3" element={<Week3 />} />
          <Route path="/week4" element={<Week4 />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
