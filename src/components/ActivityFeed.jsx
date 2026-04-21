import { UserPlus, ShoppingCart, AlertCircle, CheckCircle, CreditCard } from 'lucide-react'

const activities = [
  {
    icon: UserPlus,
    color: 'bg-indigo-100 text-indigo-600',
    title: 'New user registered',
    description: 'Sarah Johnson created an account',
    time: '2 min ago',
  },
  {
    icon: ShoppingCart,
    color: 'bg-emerald-100 text-emerald-600',
    title: 'New order placed',
    description: 'Order #ORD-7291 - Pro Plan Annual',
    time: '15 min ago',
  },
  {
    icon: CreditCard,
    color: 'bg-amber-100 text-amber-600',
    title: 'Payment received',
    description: '$299.00 from Michael Chen',
    time: '1 hour ago',
  },
  {
    icon: AlertCircle,
    color: 'bg-rose-100 text-rose-600',
    title: 'Server alert',
    description: 'CPU usage exceeded 90% threshold',
    time: '2 hours ago',
  },
  {
    icon: CheckCircle,
    color: 'bg-emerald-100 text-emerald-600',
    title: 'Task completed',
    description: 'Monthly report has been generated',
    time: '3 hours ago',
  },
]

export default function ActivityFeed() {
  return (
    <div className="bg-white rounded-xl border border-slate-200">
      <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
        <h3 className="font-semibold text-slate-800">Recent Activity</h3>
        <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium cursor-pointer">
          View all
        </button>
      </div>
      <div className="divide-y divide-slate-100">
        {activities.map((activity, index) => {
          const Icon = activity.icon
          return (
            <div key={index} className="px-6 py-4 flex items-start gap-4 hover:bg-slate-50/50 transition-colors">
              <div className={`p-2 rounded-lg ${activity.color} shrink-0`}>
                <Icon size={16} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-700">{activity.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{activity.description}</p>
              </div>
              <span className="text-xs text-slate-400 whitespace-nowrap shrink-0">{activity.time}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
