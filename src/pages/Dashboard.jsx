import React from 'react';
import { IndianRupee, ShoppingBag, Users, TrendingUp } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';

const data = [
  { name: '10 AM', revenue: 4000 },
  { name: '12 PM', revenue: 12000 },
  { name: '2 PM', revenue: 25000 },
  { name: '4 PM', revenue: 15000 },
  { name: '6 PM', revenue: 28000 },
  { name: '8 PM', revenue: 45000 },
  { name: '10 PM', revenue: 55000 },
];

const barData = [
  { name: 'Food', sales: 4000 },
  { name: 'Bar', sales: 6000 },
  { name: 'Rooms', sales: 2000 },
];

const StatCard = ({ title, value, icon: Icon, trend }) => (
  <div className="card hover:border-accent/50 transition-colors">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-textMuted text-sm font-medium">{title}</p>
        <h3 className="text-2xl font-bold mt-1 text-textLight">{value}</h3>
      </div>
      <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
        <Icon size={24} />
      </div>
    </div>
    <div className="mt-4 flex items-center text-sm">
      <TrendingUp size={16} className="text-green-500 mr-1" />
      <span className="text-green-500 font-medium">{trend}%</span>
      <span className="text-textMuted ml-2">vs yesterday</span>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="space-y-6">
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Today's Revenue" value="₹ 1,84,000" icon={IndianRupee} trend="12.5" />
        <StatCard title="Total Orders" value="142" icon={ShoppingBag} trend="8.2" />
        <StatCard title="Active Tables" value="18 / 24" icon={Users} trend="4.1" />
        <StatCard title="Avg. Order Value" value="₹ 1,295" icon={TrendingUp} trend="2.4" />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Revenue Chart */}
        <div className="card lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Revenue Trend Today</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="name" stroke="#9CA3AF" tick={{fill: '#9CA3AF'}} />
                <YAxis stroke="#9CA3AF" tick={{fill: '#9CA3AF'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1A1A1A', borderColor: '#374151', color: '#F3F4F6' }}
                  itemStyle={{ color: '#F59E0B' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#F59E0B" fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Sales Breakdown */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Sales by Category</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="name" stroke="#9CA3AF" tick={{fill: '#9CA3AF'}} />
                <Tooltip cursor={{fill: '#374151'}} contentStyle={{ backgroundColor: '#1A1A1A', borderColor: '#374151' }} />
                <Bar dataKey="sales" fill="#D4AF37" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Recent Activity Table (Mock) */}
      <div className="card overflow-hidden p-0">
        <div className="p-4 border-b border-gray-800">
          <h3 className="text-lg font-semibold">Recent Orders</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-800/50 text-textMuted text-sm">
                <th className="p-4 font-medium">Order ID</th>
                <th className="p-4 font-medium">Table/Room</th>
                <th className="p-4 font-medium">Amount</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Time</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-gray-800">
              {[
                { id: '#ORD-1045', location: 'Table 4', amount: '₹ 2,450', status: 'Cooking', time: '10 mins ago', color: 'text-orange-400 bg-orange-400/10' },
                { id: '#ORD-1044', location: 'Table 12', amount: '₹ 850', status: 'Served', time: '15 mins ago', color: 'text-blue-400 bg-blue-400/10' },
                { id: '#ORD-1043', location: 'Bar Counter', amount: '₹ 1,200', status: 'Paid', time: '22 mins ago', color: 'text-green-400 bg-green-400/10' },
                { id: '#ORD-1042', location: 'Room 204', amount: '₹ 4,100', status: 'Paid', time: '35 mins ago', color: 'text-green-400 bg-green-400/10' },
              ].map((order, i) => (
                <tr key={i} className="hover:bg-gray-800/30 transition-colors">
                  <td className="p-4 font-medium text-textLight">{order.id}</td>
                  <td className="p-4">{order.location}</td>
                  <td className="p-4">{order.amount}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${order.color}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4 text-textMuted">{order.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
