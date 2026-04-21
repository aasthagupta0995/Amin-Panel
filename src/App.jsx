import { useState } from 'react'
import { useMediaQuery } from 'react-responsive'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './components/Dashboard'

export default function App() {
  const isMobile = useMediaQuery({ maxWidth: 1024 })
  const [sidebarCollapsed, setSidebarCollapsed] = useState(isMobile)
  const [prevIsMobile, setPrevIsMobile] = useState(isMobile)

  if (prevIsMobile !== isMobile) {
    setPrevIsMobile(isMobile)
    setSidebarCollapsed(isMobile)
  }

  const toggleSidebar = () => setSidebarCollapsed((prev) => !prev)

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar collapsed={sidebarCollapsed} />

      <div
        className="transition-all duration-300"
        style={{ marginLeft: sidebarCollapsed ? 0 : 256 }}
      >
        <Header onToggleSidebar={toggleSidebar} />
        <main>
          <Dashboard />
        </main>
      </div>

      {/* Mobile overlay */}
      {isMobile && !sidebarCollapsed && (
        <div
          className="fixed inset-0 bg-black/30 z-40"
          onClick={toggleSidebar}
        />
      )}
    </div>
  )
}