import React from 'react';
import { BedDouble, Key, Settings } from 'lucide-react';

const DUMMY_ROOMS = [
  { id: 201, type: 'Standard', status: 'Occupied', guest: 'John Doe', checkout: 'Tomorrow' },
  { id: 202, type: 'Standard', status: 'Available', guest: '-', checkout: '-' },
  { id: 203, type: 'Deluxe', status: 'Cleaning', guest: '-', checkout: '-' },
  { id: 204, type: 'Deluxe', status: 'Occupied', guest: 'Alice Smith', checkout: 'Today' },
  { id: 205, type: 'Suite', status: 'Maintenance', guest: '-', checkout: '-' },
  { id: 206, type: 'Suite', status: 'Available', guest: '-', checkout: '-' },
];

const Rooms = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-textLight">Rooms Management</h2>
        <button className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
          New Booking
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {DUMMY_ROOMS.map(room => (
          <div key={room.id} className="card hover:border-accent/50 transition-colors cursor-pointer group">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-2">
                <BedDouble size={20} className={
                  room.status === 'Available' ? 'text-green-500' : 
                  room.status === 'Occupied' ? 'text-orange-500' : 
                  room.status === 'Cleaning' ? 'text-blue-500' : 'text-red-500'
                }/>
                <h3 className="text-xl font-bold text-textLight">{room.id}</h3>
              </div>
              <span className={`px-2 py-1 rounded-md text-xs font-bold ${
                  room.status === 'Available' ? 'bg-green-500/10 text-green-500' : 
                  room.status === 'Occupied' ? 'bg-orange-500/10 text-orange-500' : 
                  room.status === 'Cleaning' ? 'bg-blue-500/10 text-blue-500' : 'bg-red-500/10 text-red-500'
              }`}>
                {room.status}
              </span>
            </div>
            <p className="text-sm text-textMuted mb-4">{room.type}</p>
            
            <div className="pt-4 border-t border-gray-800 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-textMuted flex items-center"><Key size={14} className="mr-1"/> Guest</span>
                <span className="font-medium">{room.guest}</span>
              </div>
              {room.status === 'Occupied' && (
                <div className="flex justify-between">
                  <span className="text-textMuted">Check-out</span>
                  <span className="font-medium text-orange-400">{room.checkout}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rooms;
