import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, ShoppingCart, CheckSquare, Package, Receipt, Settings, LogOut, Bed, BarChart3, Flame } from 'lucide-react';

const MainLayout = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Tables', path: '/tables', icon: CheckSquare },
    { name: 'Orders (POS)', path: '/orders', icon: ShoppingCart },
    { name: 'Kitchen (KOT)', path: '/kitchen', icon: Flame },
    { name: 'Inventory', path: '/inventory', icon: Package },
    { name: 'Billing', path: '/billing', icon: Receipt },
    { name: 'Staff', path: '/staff', icon: Users },
    { name: 'Rooms', path: '/rooms', icon: Bed },
    { name: 'Reports', path: '/reports', icon: BarChart3 },
  ];

  return (
    <div className="flex h-screen bg-primary text-textLight">
      {/* Sidebar */}
      <aside className="w-64 bg-secondary border-r border-gray-800 flex flex-col">
        <div className="p-6 flex items-center justify-center border-b border-gray-800">
          <h1 className="text-2xl font-bold text-accent tracking-wider">GRAND<span className="text-textLight">HOTEL</span></h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto scrollbar-hide">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-accent/10 text-accent border border-accent/20' 
                    : 'text-textMuted hover:bg-gray-800 hover:text-textLight'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.name}</span>
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button className="flex items-center space-x-3 text-textMuted hover:text-red-400 transition-colors w-full p-3 rounded-lg hover:bg-gray-800">
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Topbar */}
        <header className="h-16 bg-secondary border-b border-gray-800 flex items-center justify-between px-6 sticky top-0 z-10">
          <h2 className="text-xl font-semibold capitalize">
            {location.pathname === '/' ? 'Dashboard' : location.pathname.replace('/', '')}
          </h2>
          <div className="flex items-center space-x-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-textLight">Admin User</p>
              <p className="text-xs text-textMuted">Owner Role</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center text-white font-bold">
              A
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
