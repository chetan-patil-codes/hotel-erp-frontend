import React, { useState } from 'react';
import { Users, Clock, IndianRupee } from 'lucide-react';

const DUMMY_TABLES = [
  { id: 1, number: 1, capacity: 4, status: 'Occupied', bill: 2450, time: '45 mins' },
  { id: 2, number: 2, capacity: 2, status: 'Available', bill: 0, time: '' },
  { id: 3, number: 3, capacity: 4, status: 'Available', bill: 0, time: '' },
  { id: 4, number: 4, capacity: 6, status: 'Reserved', bill: 0, time: 'In 30m' },
  { id: 5, number: 5, capacity: 2, status: 'Occupied', bill: 850, time: '12 mins' },
  { id: 6, number: 6, capacity: 4, status: 'Occupied', bill: 3200, time: '1h 10m' },
  { id: 7, number: 7, capacity: 8, status: 'Available', bill: 0, time: '' },
  { id: 8, number: 8, capacity: 2, status: 'Available', bill: 0, time: '' },
  { id: 9, number: 9, capacity: 4, status: 'Occupied', bill: 1100, time: '22 mins' },
  { id: 10, number: 10, capacity: 4, status: 'Available', bill: 0, time: '' },
  { id: 11, number: 11, capacity: 6, status: 'Available', bill: 0, time: '' },
  { id: 12, number: 12, capacity: 2, status: 'Reserved', bill: 0, time: 'In 1h' },
];

const Tables = () => {
  const [filter, setFilter] = useState('All');

  const filteredTables = DUMMY_TABLES.filter(t => filter === 'All' || t.status === filter);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Available': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'Occupied': return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'Reserved': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-textLight">Table Management</h2>
        <div className="flex space-x-2">
          {['All', 'Available', 'Occupied', 'Reserved'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === f ? 'bg-accent text-white' : 'bg-secondary text-textMuted hover:bg-gray-800'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredTables.map((table) => (
          <div key={table.id} className="card relative overflow-hidden group cursor-pointer hover:border-accent/50 transition-all">
            {/* Top Indicator */}
            <div className={`absolute top-0 left-0 w-full h-1 ${
              table.status === 'Available' ? 'bg-green-500' : 
              table.status === 'Occupied' ? 'bg-orange-500' : 'bg-blue-500'
            }`}></div>
            
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-textLight">Table {table.number}</h3>
                <div className="flex items-center text-textMuted text-xs mt-1">
                  <Users size={14} className="mr-1" /> {table.capacity} Seats
                </div>
              </div>
              <span className={`px-2 py-1 rounded-md text-xs font-semibold border ${getStatusColor(table.status)}`}>
                {table.status}
              </span>
            </div>

            {table.status === 'Occupied' && (
              <div className="mt-4 pt-4 border-t border-gray-800 space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-textMuted flex items-center"><IndianRupee size={14} className="mr-1"/> Running Bill</span>
                  <span className="font-bold text-accent">₹ {table.bill}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-textMuted flex items-center"><Clock size={14} className="mr-1"/> Duration</span>
                  <span className="font-medium text-textLight">{table.time}</span>
                </div>
              </div>
            )}

            {table.status === 'Reserved' && (
              <div className="mt-4 pt-4 border-t border-gray-800">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-textMuted flex items-center"><Clock size={14} className="mr-1"/> Arrival</span>
                  <span className="font-medium text-blue-400">{table.time}</span>
                </div>
              </div>
            )}
            
            {table.status === 'Available' && (
              <div className="mt-4 pt-4 border-t border-gray-800 text-center">
                <span className="text-sm font-medium text-textMuted">Ready to seat</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tables;
