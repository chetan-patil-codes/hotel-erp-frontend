import React from 'react';
import { Receipt, CheckCircle2, Clock, Printer, Download } from 'lucide-react';

const DUMMY_BILLS = [
  { id: 'INV-2026-001', table: 'Table 4', time: '10:24 AM', amount: 2450, method: 'Card', status: 'Paid' },
  { id: 'INV-2026-002', table: 'Table 12', time: '11:05 AM', amount: 850, method: 'UPI', status: 'Paid' },
  { id: 'INV-2026-003', table: 'Bar C1', time: '11:30 AM', amount: 1200, method: 'Cash', status: 'Paid' },
  { id: 'INV-2026-004', table: 'Table 2', time: '12:15 PM', amount: 3200, method: '-', status: 'Pending' },
  { id: 'INV-2026-005', table: 'Room 204', time: '01:45 PM', amount: 4100, method: 'Card', status: 'Paid' },
];

const Billing = () => {
  return (
    <div className="flex h-[calc(100vh-6rem)] gap-6">
      
      {/* Bills List */}
      <div className="w-full lg:w-1/2 flex flex-col space-y-4">
        <h2 className="text-2xl font-bold text-textLight">Recent Invoices</h2>
        
        <div className="card flex-1 overflow-y-auto p-0 border border-gray-800">
          <div className="divide-y divide-gray-800">
            {DUMMY_BILLS.map(bill => (
              <div key={bill.id} className="p-4 hover:bg-gray-800/30 cursor-pointer transition-colors flex justify-between items-center group">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    bill.status === 'Paid' ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'
                  }`}>
                    {bill.status === 'Paid' ? <CheckCircle2 size={20}/> : <Clock size={20}/>}
                  </div>
                  <div>
                    <h4 className="font-semibold text-textLight">{bill.id}</h4>
                    <p className="text-xs text-textMuted">{bill.table} • {bill.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-accent group-hover:text-white transition-colors">₹ {bill.amount}</p>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    bill.status === 'Paid' ? 'bg-gray-800 text-textMuted' : 'bg-orange-500/20 text-orange-500 font-medium'
                  }`}>
                    {bill.status === 'Paid' ? bill.method : 'Awaiting Payment'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Invoice Preview */}
      <div className="hidden lg:flex w-1/2 flex-col space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-textLight">Invoice Preview</h2>
          <div className="flex space-x-2">
            <button className="p-2 bg-secondary border border-gray-700 rounded-lg hover:text-accent transition-colors"><Printer size={20}/></button>
            <button className="p-2 bg-secondary border border-gray-700 rounded-lg hover:text-accent transition-colors"><Download size={20}/></button>
          </div>
        </div>

        {/* The Receipt */}
        <div className="flex-1 bg-white rounded-xl shadow-2xl overflow-y-auto p-8 text-black border-t-8 border-accent relative">
          
          <div className="text-center border-b border-gray-300 pb-6 mb-6">
            <h1 className="text-3xl font-black uppercase tracking-wider">GRAND HOTEL</h1>
            <p className="text-sm text-gray-500 mt-1">123 Business Avenue, City Center</p>
            <p className="text-sm text-gray-500">Ph: +91 9876543210 | GSTIN: 29ABCDE1234F1Z5</p>
          </div>

          <div className="flex justify-between text-sm mb-6 font-medium">
            <div>
              <p className="text-gray-500">Bill No:</p>
              <p>INV-2026-001</p>
            </div>
            <div className="text-right">
              <p className="text-gray-500">Date & Time:</p>
              <p>07 May 2026, 10:24 AM</p>
            </div>
          </div>
          
          <div className="mb-6 bg-gray-100 p-3 rounded font-bold text-center">
            Table 4 (Dine-in)
          </div>

          <table className="w-full text-sm mb-6">
            <thead className="border-b-2 border-black">
              <tr>
                <th className="text-left py-2">Item</th>
                <th className="text-center py-2">Qty</th>
                <th className="text-right py-2">Amount</th>
              </tr>
            </thead>
            <tbody className="border-b border-gray-300">
              <tr>
                <td className="py-3">Chicken Tikka</td>
                <td className="text-center">2</td>
                <td className="text-right">₹ 560.00</td>
              </tr>
              <tr>
                <td className="py-3">Butter Chicken</td>
                <td className="text-center">1</td>
                <td className="text-right">₹ 350.00</td>
              </tr>
              <tr>
                <td className="py-3">Garlic Naan</td>
                <td className="text-center">4</td>
                <td className="text-right">₹ 200.00</td>
              </tr>
              <tr>
                <td className="py-3">Kingfisher Premium</td>
                <td className="text-center">4</td>
                <td className="text-right">₹ 1200.00</td>
              </tr>
            </tbody>
          </table>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>₹ 2310.00</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>CGST (2.5%)</span>
              <span>₹ 57.75</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>SGST (2.5%)</span>
              <span>₹ 57.75</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Service Charge (1%)</span>
              <span>₹ 23.10</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Round Off</span>
              <span>₹ 1.40</span>
            </div>
            <div className="flex justify-between text-xl font-bold border-t-2 border-black pt-3 mt-3">
              <span>Grand Total</span>
              <span>₹ 2450.00</span>
            </div>
          </div>
          
          <div className="mt-8 text-center border-t border-gray-300 pt-6">
            <p className="font-bold text-gray-800">PAID VIA CARD</p>
            <p className="text-sm text-gray-500 mt-2">Thank you for visiting! Have a nice day.</p>
          </div>

        </div>
      </div>
      
    </div>
  );
};

export default Billing;
