import React from 'react';
import { Clock, CheckSquare, Flame, AlertCircle } from 'lucide-react';

const DUMMY_KOT = [
  { id: 'KOT-104', table: 'Table 4', time: '10:24 AM', elapsed: '15m', status: 'Cooking', items: [
    { name: 'Chicken Tikka', qty: 2, notes: 'Extra spicy' },
    { name: 'Butter Chicken', qty: 1, notes: '' },
    { name: 'Garlic Naan', qty: 4, notes: 'Make it crisp' }
  ]},
  { id: 'KOT-105', table: 'Table 12', time: '10:35 AM', elapsed: '4m', status: 'Pending', items: [
    { name: 'Paneer Chilli', qty: 1, notes: '' },
    { name: 'Veg Fried Rice', qty: 2, notes: 'No MSG' }
  ]},
  { id: 'KOT-106', table: 'Room 204', time: '10:38 AM', elapsed: '1m', status: 'Pending', items: [
    { name: 'Mutton Biryani', qty: 2, notes: '' }
  ]}
];

const Kitchen = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-textLight">Kitchen Display System (KOT)</h2>
        <div className="flex space-x-4">
          <div className="flex items-center text-sm"><span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span> Pending</div>
          <div className="flex items-center text-sm"><span className="w-3 h-3 bg-orange-500 rounded-full mr-2"></span> Cooking</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {DUMMY_KOT.map(kot => (
          <div key={kot.id} className={`card flex flex-col border-t-4 ${kot.status === 'Pending' ? 'border-t-red-500' : 'border-t-orange-500'}`}>
            <div className="flex justify-between items-start border-b border-gray-800 pb-3 mb-3">
              <div>
                <h3 className="font-bold text-xl">{kot.table}</h3>
                <p className="text-sm text-textMuted">{kot.id}</p>
              </div>
              <div className="text-right">
                <span className={`flex items-center text-sm font-bold ${parseInt(kot.elapsed) > 10 ? 'text-red-500' : 'text-textMuted'}`}>
                  <Clock size={14} className="mr-1"/> {kot.elapsed}
                </span>
                <p className="text-xs text-textMuted mt-1">{kot.time}</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto mb-4 space-y-3">
              {kot.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start bg-gray-800/30 p-2 rounded">
                  <div className="flex-1">
                    <p className="font-medium text-textLight text-lg">{item.name}</p>
                    {item.notes && <p className="text-xs text-yellow-500 flex items-center mt-1"><AlertCircle size={12} className="mr-1"/>{item.notes}</p>}
                  </div>
                  <span className="font-bold text-lg bg-gray-800 px-3 py-1 rounded">x{item.qty}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-gray-800 mt-auto">
              {kot.status === 'Pending' ? (
                <button className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-bold flex items-center justify-center transition-colors">
                  <Flame size={18} className="mr-2"/> Start Cooking
                </button>
              ) : (
                <button className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold flex items-center justify-center transition-colors">
                  <CheckSquare size={18} className="mr-2"/> Mark Ready
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Kitchen;
