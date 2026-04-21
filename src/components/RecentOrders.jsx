const orders = [
  { id: '#ORD-7291', customer: 'Sarah Johnson', product: 'Pro Plan Annual', amount: '$299.00', status: 'Completed', date: 'Apr 21, 2026' },
  { id: '#ORD-7290', customer: 'Michael Chen', product: 'Team License', amount: '$599.00', status: 'Processing', date: 'Apr 21, 2026' },
  { id: '#ORD-7289', customer: 'Emily Davis', product: 'Starter Plan', amount: '$49.00', status: 'Completed', date: 'Apr 20, 2026' },
  { id: '#ORD-7288', customer: 'Robert Wilson', product: 'Enterprise Plan', amount: '$1,299.00', status: 'Pending', date: 'Apr 20, 2026' },
  { id: '#ORD-7287', customer: 'Lisa Anderson', product: 'Pro Plan Monthly', amount: '$29.00', status: 'Completed', date: 'Apr 19, 2026' },
  { id: '#ORD-7286', customer: 'David Martinez', product: 'Team License', amount: '$599.00', status: 'Cancelled', date: 'Apr 19, 2026' },
]

const statusStyles = {
  Completed: 'bg-emerald-50 text-emerald-700',
  Processing: 'bg-blue-50 text-blue-700',
  Pending: 'bg-amber-50 text-amber-700',
  Cancelled: 'bg-rose-50 text-rose-700',
}

export default function RecentOrders() {
  return (
    <div className="bg-white rounded-xl border border-slate-200">
      <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
        <h3 className="font-semibold text-slate-800">Recent Orders</h3>
        <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium cursor-pointer">
          View all
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
              <th className="px-6 py-3">Order ID</th>
              <th className="px-6 py-3">Customer</th>
              <th className="px-6 py-3">Product</th>
              <th className="px-6 py-3">Amount</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-indigo-600">{order.id}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center text-xs font-bold text-slate-600">
                      {order.customer.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-sm text-slate-700">{order.customer}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{order.product}</td>
                <td className="px-6 py-4 text-sm font-medium text-slate-700">{order.amount}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
