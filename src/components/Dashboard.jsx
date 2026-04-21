import { DollarSign, Users, ShoppingCart, Eye } from 'lucide-react'
import StatsCard from './StatsCard'
import RecentOrders from './RecentOrders'
import ActivityFeed from './ActivityFeed'

const stats = [
  { title: 'Total Revenue', value: '$45,231', change: '+12.5%', changeType: 'up', icon: DollarSign, color: 'indigo' },
  { title: 'Total Users', value: '2,338', change: '+8.2%', changeType: 'up', icon: Users, color: 'emerald' },
  { title: 'Total Orders', value: '1,245', change: '-3.1%', changeType: 'down', icon: ShoppingCart, color: 'amber' },
  { title: 'Page Views', value: '54,123', change: '+18.7%', changeType: 'up', icon: Eye, color: 'rose' },
]

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">Welcome back, John. Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-slate-800">Revenue Overview</h3>
            <div className="flex gap-2">
              {['7D', '1M', '3M', '1Y'].map((period) => (
                <button
                  key={period}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    period === '1M'
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          {/* Revenue Chart Bars */}
          <div className="flex items-end gap-3 h-52">
            {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 95, 50].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-indigo-500/80 rounded-t-md hover:bg-indigo-600 transition-colors cursor-pointer"
                  style={{ height: `${height}%` }}
                ></div>
                <span className="text-xs text-slate-400">
                  {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-800 mb-6">Traffic Sources</h3>
          <div className="space-y-4">
            {[
              { name: 'Direct', value: '42%', width: '42%', color: 'bg-indigo-500' },
              { name: 'Organic Search', value: '28%', width: '28%', color: 'bg-emerald-500' },
              { name: 'Social Media', value: '18%', width: '18%', color: 'bg-amber-500' },
              { name: 'Referral', value: '8%', width: '8%', color: 'bg-rose-500' },
              { name: 'Email', value: '4%', width: '4%', color: 'bg-purple-500' },
            ].map((source) => (
              <div key={source.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-slate-600">{source.name}</span>
                  <span className="text-sm font-medium text-slate-700">{source.value}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${source.color}`}
                    style={{ width: source.width }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Orders & Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <RecentOrders />
        </div>
        <div>
          <ActivityFeed />
        </div>
      </div>
    </div>
  )
}
