import React, { useState } from 'react';
import { Package, AlertTriangle, Search, Filter } from 'lucide-react';

const DUMMY_INVENTORY = [
  { id: 1, name: 'Basmati Rice', category: 'Kitchen', stock: 45, unit: 'kg', minStock: 10, status: 'Good' },
  { id: 2, name: 'Chicken', category: 'Kitchen', stock: 8, unit: 'kg', minStock: 15, status: 'Low' },
  { id: 3, name: 'Onions', category: 'Kitchen', stock: 2, unit: 'kg', minStock: 5, status: 'Critical' },
  { id: 4, name: 'Cooking Oil', category: 'Kitchen', stock: 12, unit: 'L', minStock: 5, status: 'Good' },
  { id: 5, name: 'Kingfisher Premium', category: 'Bar', stock: 120, unit: 'bottles', minStock: 48, status: 'Good' },
  { id: 6, name: 'Old Monk Rum', category: 'Bar', stock: 4, unit: 'bottles', minStock: 10, status: 'Low' },
  { id: 7, name: 'Tomato Ketchup', category: 'Kitchen', stock: 15, unit: 'bottles', minStock: 5, status: 'Good' },
  { id: 8, name: 'Ice Cream (Vanilla)', category: 'Kitchen', stock: 1, unit: 'tub', minStock: 3, status: 'Critical' },
];

const Inventory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filtered = DUMMY_INVENTORY.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-textLight">Inventory Management</h2>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" size={18} />
            <input 
              type="text" 
              placeholder="Search items..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-secondary border border-gray-700 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:border-accent text-sm"
            />
          </div>
          <button className="bg-secondary border border-gray-700 p-2 rounded-lg text-textMuted hover:text-textLight hover:border-accent transition-colors">
            <Filter size={20} />
          </button>
          <button className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap">
            Add Stock
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card border-l-4 border-l-green-500">
          <p className="text-sm text-textMuted">Good Stock</p>
          <p className="text-2xl font-bold mt-1">124 Items</p>
        </div>
        <div className="card border-l-4 border-l-yellow-500">
          <p className="text-sm text-textMuted">Low Stock Warning</p>
          <p className="text-2xl font-bold mt-1 text-yellow-500">12 Items</p>
        </div>
        <div className="card border-l-4 border-l-red-500 bg-red-500/5">
          <p className="text-sm text-textMuted">Critical Stock</p>
          <p className="text-2xl font-bold mt-1 text-red-500 flex items-center">
            5 Items <AlertTriangle size={20} className="ml-2"/>
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-primary/50 text-textMuted text-sm border-b border-gray-800">
                <th className="p-4 font-medium">Item Name</th>
                <th className="p-4 font-medium">Category</th>
                <th className="p-4 font-medium">Current Stock</th>
                <th className="p-4 font-medium">Min Level</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-gray-800">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-gray-800/30 transition-colors">
                  <td className="p-4 font-medium flex items-center">
                    <Package size={16} className="mr-3 text-textMuted" />
                    {item.name}
                  </td>
                  <td className="p-4 text-textMuted">{item.category}</td>
                  <td className="p-4">
                    <span className={`font-bold ${
                      item.status === 'Critical' ? 'text-red-500' : 
                      item.status === 'Low' ? 'text-yellow-500' : 'text-textLight'
                    }`}>
                      {item.stock} {item.unit}
                    </span>
                  </td>
                  <td className="p-4 text-textMuted">{item.minStock} {item.unit}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-md text-xs font-semibold ${
                      item.status === 'Critical' ? 'bg-red-500/10 text-red-500' : 
                      item.status === 'Low' ? 'bg-yellow-500/10 text-yellow-500' : 
                      'bg-green-500/10 text-green-500'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-accent hover:text-white transition-colors text-xs font-medium border border-accent/30 px-3 py-1 rounded">Update</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Inventory;
