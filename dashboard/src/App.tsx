import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const salesData = [
  { month: 'Jan', revenue: 12000, users: 320 },
  { month: 'Feb', revenue: 14500, users: 360 },
  { month: 'Mar', revenue: 13250, users: 340 },
  { month: 'Apr', revenue: 16000, users: 410 },
  { month: 'May', revenue: 17200, users: 440 },
  { month: 'Jun', revenue: 18150, users: 470 },
]

function StatCard({ label, value, delta }: { label: string; value: string; delta?: string }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="mt-2 flex items-baseline gap-2">
        <div className="text-2xl font-semibold text-gray-900">{value}</div>
        {delta && <div className="text-xs font-medium text-emerald-600">{delta}</div>}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-gray-200 bg-white p-4 md:block">
          <div className="mb-6 text-xl font-semibold">Acme Dashboard</div>
          <nav className="space-y-1 text-sm">
            <a className="flex items-center gap-2 rounded-md px-3 py-2 bg-gray-100 text-gray-900" href="#">Overview</a>
            <a className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-gray-50" href="#">Sales</a>
            <a className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-gray-50" href="#">Customers</a>
            <a className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-gray-50" href="#">Reports</a>
            <a className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-gray-50" href="#">Settings</a>
          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1">
          {/* Topbar */}
          <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
              <div className="text-lg font-medium">Overview</div>
              <div className="flex items-center gap-3">
                <input
                  placeholder="Search…"
                  className="w-56 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="size-9 rounded-full bg-gray-200" />
              </div>
            </div>
          </header>

          {/* Content */}
          <div className="mx-auto max-w-7xl space-y-6 p-4">
            {/* Stat cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Revenue" value="$18,150" delta="↑ 6.1%" />
              <StatCard label="Active Users" value="470" delta="↑ 4.5%" />
              <StatCard label="Orders" value="1,284" delta="↑ 2.2%" />
              <StatCard label="Refunds" value="32" delta="↓ 0.5%" />
            </div>

            {/* Chart + Table grid */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm lg:col-span-2">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-500">Revenue</div>
                    <div className="text-lg font-semibold">Last 6 months</div>
                  </div>
                </div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={salesData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="month" tickLine={false} axisLine={false} />
                      <YAxis tickLine={false} axisLine={false} />
                      <Tooltip />
                      <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="mb-3 text-lg font-semibold">Top Products</div>
                <ul className="space-y-3 text-sm">
                  {[
                    { name: 'Pro Plan', sales: 542 },
                    { name: 'Starter Plan', sales: 421 },
                    { name: 'Onboarding', sales: 187 },
                    { name: 'Consulting', sales: 96 },
                  ].map((item) => (
                    <li key={item.name} className="flex items-center justify-between">
                      <span>{item.name}</span>
                      <span className="font-medium">{item.sales}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
