import { AlignLeft, Search, Bell, Sun, Moon, ChevronDown } from 'lucide-react'
import { useState } from 'react'

export default function Header({ onToggleSidebar }) {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-6 py-3">
      <div className="flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-4">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <AlignLeft size={20} className="text-slate-600" />
          </button>

          {/* Search */}
          <div className="relative hidden sm:block">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search anything..."
              className="pl-10 pr-4 py-2 w-72 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all"
            />
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {darkMode ? <Sun size={18} className="text-slate-600" /> : <Moon size={18} className="text-slate-600" />}
          </button>

          <button className="p-2 rounded-lg hover:bg-slate-100 transition-colors relative cursor-pointer">
            <Bell size={18} className="text-slate-600" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <div className="w-px h-8 bg-slate-200 mx-1"></div>

          <button className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-xs font-bold text-white">
              JD
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-slate-700">John Doe</p>
              <p className="text-xs text-slate-400">Admin</p>
            </div>
            <ChevronDown size={14} className="text-slate-400 hidden md:block" />
          </button>
        </div>
      </div>
    </header>
  )
}
