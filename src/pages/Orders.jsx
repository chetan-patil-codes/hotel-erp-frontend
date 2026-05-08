import React, { useState, useEffect } from 'react';
import { Search, Plus, Minus, ShoppingBag, IndianRupee, Loader2 } from 'lucide-react';
import api from '../services/api';

const MENU_CATEGORIES = ['All', 'Starters', 'Main Course', 'Breads', 'Beverages', 'Bar'];

const Orders = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        const response = await api.get('/menu');
        setMenuItems(response.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching menu:', err);
        setError('Failed to load menu items');
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i._id === item._id);
      if (existing) {
        return prev.map(i => i._id === item._id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item._id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : item;
      }
      return item;
    }).filter(item => item.qty > 0));
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const taxes = subtotal * 0.05; // 5% GST
  const total = subtotal + taxes;

  return (
    <div className="flex h-[calc(100vh-6rem)] gap-6">
      
      {/* Menu Area */}
      <div className="flex-1 flex flex-col space-y-4 overflow-hidden">
        
        {/* Search & Categories */}
        <div className="bg-secondary p-4 rounded-xl border border-gray-800 space-y-4 shrink-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" size={20} />
            <input 
              type="text" 
              placeholder="Search menu items..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-primary border border-gray-700 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:border-accent text-textLight"
            />
          </div>
          <div className="flex overflow-x-auto space-x-2 pb-2 scrollbar-hide">
            {MENU_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === cat ? 'bg-accent text-white' : 'bg-primary border border-gray-800 text-textMuted hover:text-textLight'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="flex-1 overflow-y-auto pr-2">
          {loading ? (
            <div className="h-64 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-accent animate-spin" />
            </div>
          ) : error ? (
            <div className="h-64 flex items-center justify-center text-red-500 font-medium">
              {error}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredItems.map(item => (
                <div 
                  key={item._id} 
                  onClick={() => addToCart(item)}
                  className="bg-secondary p-4 rounded-xl border border-gray-800 cursor-pointer hover:border-accent/50 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className={`w-3 h-3 rounded-full mt-1 ${
                        item.type === 'Veg' ? 'bg-green-500' : 
                        item.type === 'Non-Veg' ? 'bg-red-500' : 'bg-yellow-500'
                      }`}></span>
                      <span className="text-xs text-textMuted bg-primary px-2 py-1 rounded-md">{item.category}</span>
                    </div>
                    <h3 className="font-semibold text-textLight group-hover:text-accent transition-colors">{item.name}</h3>
                  </div>
                  <div className="mt-4 font-bold flex items-center">
                    <IndianRupee size={16} className="mr-1" /> {item.price}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Cart/POS Sidebar */}
      <div className="w-96 bg-secondary border border-gray-800 rounded-xl flex flex-col overflow-hidden shrink-0">
        <div className="p-4 border-b border-gray-800 bg-primary/30 flex justify-between items-center">
          <h3 className="font-bold flex items-center text-lg"><ShoppingBag size={20} className="mr-2 text-accent"/> Current Order</h3>
          <span className="bg-accent/20 text-accent px-2 py-1 rounded-lg text-xs font-bold">Table 4</span>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-textMuted">
              <ShoppingBag size={48} className="mb-4 opacity-20" />
              <p>Cart is empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex justify-between items-center bg-primary p-3 rounded-lg border border-gray-800">
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{item.name}</h4>
                  <p className="text-xs text-textMuted flex items-center mt-1"><IndianRupee size={10}/> {item.price}</p>
                </div>
                <div className="flex items-center space-x-3 ml-4">
                  <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 bg-secondary rounded flex items-center justify-center hover:text-accent border border-gray-700"><Minus size={14}/></button>
                  <span className="font-semibold w-4 text-center">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 bg-secondary rounded flex items-center justify-center hover:text-accent border border-gray-700"><Plus size={14}/></button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-4 bg-primary/50 border-t border-gray-800 space-y-3">
          <div className="flex justify-between text-sm text-textMuted">
            <span>Subtotal</span>
            <span>₹ {subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-textMuted">
            <span>GST (5%)</span>
            <span>₹ {taxes.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold border-t border-gray-800 pt-3">
            <span>Total</span>
            <span className="text-accent">₹ {total.toFixed(2)}</span>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            <button className="py-3 rounded-lg border border-accent text-accent font-semibold hover:bg-accent hover:text-white transition-colors">
              Save/Hold
            </button>
            <button className="py-3 rounded-lg bg-accent text-white font-semibold hover:opacity-90 transition-opacity">
              Send KOT
            </button>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default Orders;
