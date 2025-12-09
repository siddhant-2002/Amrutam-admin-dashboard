import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  RotateCw, 
  Download, 
  ChevronLeft, 
  ChevronRight,
  ArrowUpDown
} from 'lucide-react';

const PaymentHistory = () => {
    
  const data = [
    { id: 1, name: 'Isabel Wiza', email: 'alinamath@gmail.com', mobile: '+91 8805322849', amount: '4,290', date: '1 Feb 2024', wallet: '30,000', status: 'Paid', approvalDate: '1st October, 2023', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100' },
    { id: 2, name: 'Soumya Maheswari', email: 'alinamath@gmail.com', mobile: '+91 8805322849', amount: '5,290', date: '1 Feb 2024', wallet: '30,000', status: 'Decline', approvalDate: '2nd July, 2023', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' },
    { id: 3, name: 'Margie O\'Reilley', email: 'alinamath@gmail.com', mobile: '+91 8805322849', amount: '4,290', date: '1 Feb 2024', wallet: '30,000', status: 'Decline', approvalDate: '14th November, 2023', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100' },
    { id: 4, name: 'Lucas Legros', email: 'alinamath@gmail.com', mobile: '+91 8805322849', amount: '4,290', date: '1 Feb 2024', wallet: '30,000', status: 'Decline', approvalDate: '14th November, 2023', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100' },
    { id: 5, name: 'Shanelle Ziemann', email: 'alinamath@gmail.com', mobile: '+91 8805322849', amount: '5,290', date: '1 Feb 2024', wallet: '30,000', status: 'Paid', approvalDate: '15th December, 2023', img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100' },
    { id: 6, name: 'William Stephan', email: 'alinamath@gmail.com', mobile: '+91 8805322849', amount: '5,290', date: '1 Feb 2024', wallet: '30,000', status: 'Paid', approvalDate: '15th December, 2023', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100' },
    { id: 7, name: 'Smith Birkin', email: 'alinamath@gmail.com', mobile: '+91 8805322849', amount: '5,290', date: '1 Feb 2024', wallet: '30,000', status: 'Paid', approvalDate: '', img: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=100' },
  ];

  return (
    <div className="max-w-[1400px] mx-auto">
       <div className="mb-8 text-gray-500 font-medium text-sm">
        <span className="cursor-pointer">Affiliate</span>
        <span className="mx-2">{'>'}</span>
        <span className="cursor-pointer">Payment</span>
        <span className="mx-2">{'>'}</span>
        <span className="text-[#3A643B] font-semibold">Payment History</span>
      </div>

       <div className="bg-white rounded-xl p-6 shadow-sm">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
           <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
               <h3 className="text-[1.1rem] font-semibold text-[#1F2937] whitespace-nowrap">Payment History</h3>
               <div className="bg-[#F3F4F6] rounded-lg py-2 px-4 flex items-center w-full md:w-[250px] order-last md:order-none">
                   <Search size={18} className="text-gray-400 shrink-0" />
                   <input type="text" placeholder="Search here" className="border-none bg-transparent outline-none ml-2 w-full text-sm text-gray-600 placeholder:text-gray-400" />
              </div>
               <div className="flex gap-2">
                 <button className="w-9 h-9 rounded-lg flex items-center justify-center border border-gray-200 text-[#3A643B] bg-transparent transition-all hover:bg-gray-50"><Plus size={18} /></button>
                 <button className="w-9 h-9 rounded-lg flex items-center justify-center border border-gray-200 text-[#3A643B] bg-transparent transition-all hover:bg-gray-50"><RotateCw size={16} /></button>
               </div>
           </div>
           
           <div className="flex gap-3 self-end md:self-auto">
             <button className="w-9 h-9 rounded-lg flex items-center justify-center border border-gray-200 text-gray-500 bg-transparent transition-all hover:bg-gray-50"><ArrowUpDown size={16} /></button>
             <button className="w-9 h-9 rounded-lg flex items-center justify-center border border-gray-200 text-[#3A643B] bg-transparent transition-all hover:bg-gray-50"><Download size={16} /></button>
           </div>
         </div>
         
         <div className="mb-8 overflow-x-auto">
           <table className="w-full border-collapse min-w-[1000px]">
             <thead>
               <tr>
                 <th className="p-4 text-left w-10">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#3A643B] focus:ring-[#3A643B]" />
                 </th>
                 <th className="text-left p-4 font-bold text-[#1F2937] text-[0.85rem]">Doctor Name</th>
                 <th className="text-left p-4 font-bold text-[#1F2937] text-[0.85rem]">Email-id</th>
                 <th className="text-left p-4 font-bold text-[#1F2937] text-[0.85rem]">Mobile</th>
                 <th className="text-left p-4 font-bold text-[#1F2937] text-[0.85rem]">Amount Withdrawal</th>
                 <th className="text-left p-4 font-bold text-[#1F2937] text-[0.85rem]">Requested Date</th>
                 <th className="text-left p-4 font-bold text-[#1F2937] text-[0.85rem]">Wallet Amount</th>
                 <th className="text-left p-4 font-bold text-[#1F2937] text-[0.85rem]">Details</th>
                 <th className="text-left p-4 font-bold text-[#1F2937] text-[0.85rem]">Status</th>
                 <th className="text-left p-4 font-bold text-[#1F2937] text-[0.85rem]">Approval Date</th>
               </tr>
             </thead>
             <tbody>
               {data.map((row, i) => (
                 <tr key={i} className="hover:bg-gray-50/50">
                   <td className="p-4 border-b border-gray-100">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#3A643B] focus:ring-[#3A643B]" />
                   </td>
                   <td className="p-4 border-b border-gray-100 text-[#1F2937] text-[0.9rem]">
                     <div className="flex items-center gap-3">
                       <img src={row.img} alt={row.name} className="w-8 h-8 rounded-full object-cover" />
                       <span className="font-medium text-gray-700">{row.name}</span>
                     </div>
                   </td>
                   <td className="p-4 border-b border-gray-100 text-gray-600 text-[0.85rem]">{row.email}</td>
                   <td className="p-4 border-b border-gray-100 text-gray-600 text-[0.85rem]">{row.mobile}</td>
                   <td className="p-4 border-b border-gray-100 text-gray-900 font-medium text-[0.85rem]">{row.amount}</td>
                   <td className="p-4 border-b border-gray-100 text-gray-600 text-[0.85rem]">{row.date}</td>
                   <td className="p-4 border-b border-gray-100 text-gray-900 font-medium text-[0.85rem]">{row.wallet}</td>
                   <td className="p-4 border-b border-gray-100">
                     <button className="text-[#3A643B] font-bold text-[0.8rem] hover:underline">View All</button>
                   </td>
                   <td className="p-4 border-b border-gray-100">
                     <span className={`font-bold text-[0.8rem] ${row.status === 'Paid' ? 'text-[#10B981]' : 'text-red-500'}`}>
                         {row.status}
                     </span>
                   </td>
                   <td className="p-4 border-b border-gray-100 text-gray-700 text-[0.85rem] font-medium">{row.approvalDate}</td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>
         
         <div className="flex justify-between items-center text-gray-500 text-[0.8rem] px-2">
           <span>Rows per page: 7</span>
           <div className="flex items-center gap-4">
               <span>1-7 of 80</span>
               <div className="flex gap-2 items-center">
                <button className="w-7 h-7 flex items-center justify-center rounded text-gray-600 hover:bg-gray-100 bg-gray-50 border border-gray-200"><ChevronLeft size={16} /></button>
                <button className="w-7 h-7 flex items-center justify-center rounded text-gray-600 hover:bg-gray-100 bg-gray-50 border border-gray-200"><ChevronRight size={16} /></button>
               </div>
           </div>
         </div>
      </div>
    </div>
  );
};

export default PaymentHistory;
