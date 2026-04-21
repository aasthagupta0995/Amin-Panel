import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut,
  ChevronDown,
  Package,
  FileText,
  Mail,
  Calendar,
} from 'lucide-react'
import { useState } from 'react'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Users, label: 'Users', badge: '24' },
  { icon: ShoppingCart, label: 'Orders', badge: '12' },
  { icon: Package, label: 'Products' },
  { icon: BarChart3, label: 'Analytics' },
  { icon: FileText, label: 'Reports' },
  { icon: Mail, label: 'Messages', badge: '3' },
  { icon: Calendar, label: 'Calendar' },
]

const bottomItems = [
  { icon: Settings, label: 'Settings' },
  { icon: HelpCircle, label: 'Help Center' },
]

export default function Sidebar({ collapsed }) {
  const [activeItem, setActiveItem] = useState('Dashboard')

  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-slate-900 text-white transition-all duration-300 z-50 flex flex-col ${
        collapsed ? 'w-0 overflow-hidden' : 'w-64'
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-700/50">
        <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center font-bold text-sm shrink-0">
          AP
        </div>
        <span className="text-lg font-semibold tracking-tight whitespace-nowrap">
          Admin Panel
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <p className="px-3 mb-2 text-xs font-medium text-slate-400 uppercase tracking-wider">
          Main Menu
        </p>
        <ul className="space-y-1">
          {menuItems.map(({ icon: Icon, label, badge, active }) => (
            <li key={label}>
              <button
                onClick={() => setActiveItem(label)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeItem === label
                    ? 'bg-indigo-500/20 text-indigo-400'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={18} className="shrink-0" />
                <span className="whitespace-nowrap">{label}</span>
                {badge && (
                  <span className="ml-auto text-xs bg-indigo-500 text-white px-2 py-0.5 rounded-full">
                    {badge}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Section */}
      <div className="px-3 py-4 border-t border-slate-700/50">
        <ul className="space-y-1">
          {bottomItems.map(({ icon: Icon, label }) => (
            <li key={label}>
              <button
                onClick={() => setActiveItem(label)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeItem === label
                    ? 'bg-indigo-500/20 text-indigo-400'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={18} className="shrink-0" />
                <span className="whitespace-nowrap">{label}</span>
              </button>
            </li>
          ))}
        </ul>

        {/* User Profile */}
        <div className="mt-4 flex items-center gap-3 px-3 py-3 rounded-lg bg-slate-800/50">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-xs font-bold shrink-0">
            JD
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">John Doe</p>
            <p className="text-xs text-slate-400 truncate">Administrator</p>
          </div>
          <LogOut size={16} className="ml-auto text-slate-400 hover:text-white cursor-pointer shrink-0" />
        </div>
      </div>
    </aside>
  )
}
