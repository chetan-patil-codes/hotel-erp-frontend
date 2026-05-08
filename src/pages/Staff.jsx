import React from 'react';
import { UserCircle, Mail, Phone, CalendarCheck } from 'lucide-react';

const DUMMY_STAFF = [
  { id: 1, name: 'John Doe', role: 'Manager', email: 'john@hotel.com', phone: '+91 9876543210', status: 'Active Shift' },
  { id: 2, name: 'Alice Smith', role: 'Cashier', email: 'alice@hotel.com', phone: '+91 9876543211', status: 'Active Shift' },
  { id: 3, name: 'Bob Williams', role: 'Waiter', email: 'bob@hotel.com', phone: '+91 9876543212', status: 'Active Shift' },
  { id: 4, name: 'Charlie Davis', role: 'Waiter', email: 'charlie@hotel.com', phone: '+91 9876543213', status: 'Off Duty' },
  { id: 5, name: 'Chef Gordon', role: 'Kitchen Head', email: 'gordon@hotel.com', phone: '+91 9876543214', status: 'Active Shift' },
  { id: 6, name: 'Ravi Kumar', role: 'Kitchen Staff', email: 'ravi@hotel.com', phone: '+91 9876543215', status: 'Active Shift' },
];

const Staff = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-textLight">Staff Directory</h2>
        <button className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
          + Add Staff
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DUMMY_STAFF.map(staff => (
          <div key={staff.id} className="card hover:border-accent/30 transition-colors group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-textMuted group-hover:text-accent group-hover:bg-accent/10 transition-colors">
                  <UserCircle size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-textLight">{staff.name}</h3>
                  <p className="text-xs text-textMuted font-medium">{staff.role}</p>
                </div>
              </div>
              <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded ${
                staff.status === 'Active Shift' ? 'bg-green-500/10 text-green-500' : 'bg-gray-800 text-textMuted'
              }`}>
                {staff.status}
              </span>
            </div>
            
            <div className="space-y-2 mt-6">
              <div className="flex items-center text-sm text-textMuted">
                <Mail size={14} className="mr-2" />
                {staff.email}
              </div>
              <div className="flex items-center text-sm text-textMuted">
                <Phone size={14} className="mr-2" />
                {staff.phone}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-800 flex justify-between items-center">
              <div className="flex items-center text-xs font-medium text-textMuted">
                <CalendarCheck size={14} className="mr-1 text-accent" />
                Present today
              </div>
              <button className="text-xs text-accent hover:text-white transition-colors">
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Staff;
