import React from 'react';
import { BarChart3, TrendingUp, TrendingDown, IndianRupee } from 'lucide-react';

const Reports = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-textLight">Analytics & Reports</h2>
        <div className="flex space-x-2 text-sm">
          <button className="bg-secondary px-3 py-1.5 rounded-lg border border-gray-700 text-textMuted">Weekly</button>
          <button className="bg-accent px-3 py-1.5 rounded-lg text-white font-medium">Monthly</button>
          <button className="bg-secondary px-3 py-1.5 rounded-lg border border-gray-700 text-textMuted">Yearly</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Sample Report Cards */}
        {[
          { title: 'Total Revenue', value: '₹ 45,84,000', trend: '+14%', up: true },
          { title: 'Net Profit', value: '₹ 12,50,000', trend: '+8%', up: true },
          { title: 'Total Expenses', value: '₹ 8,20,000', trend: '-2%', up: false },
          { title: 'Avg Table Value', value: '₹ 1,450', trend: '+5%', up: true },
        ].map((stat, i) => (
          <div key={i} className="card border-t-2 border-t-accent">
            <p className="text-sm text-textMuted">{stat.title}</p>
            <h3 className="text-2xl font-bold mt-2 text-textLight">{stat.value}</h3>
            <div className={`flex items-center text-sm mt-3 ${stat.up ? 'text-green-500' : 'text-red-500'}`}>
              {stat.up ? <TrendingUp size={16} className="mr-1"/> : <TrendingDown size={16} className="mr-1"/>}
              <span>{stat.trend}</span>
              <span className="text-textMuted ml-2">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="card h-64 flex flex-col items-center justify-center border-dashed border-2 border-gray-700 bg-transparent">
        <BarChart3 size={48} className="text-textMuted mb-4 opacity-50" />
        <p className="text-lg font-medium text-textLight">Advanced Charting Engine Loading...</p>
        <p className="text-sm text-textMuted">Historical data is being aggregated.</p>
      </div>
    </div>
  );
};

export default Reports;
