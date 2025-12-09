import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Plus, 
  RotateCw, 
  Download, 
  ChevronLeft, 
  ChevronRight,
  Ticket,
  ChevronDown
} from 'lucide-react';

const CommissionCard = ({ title, typeLabel }) => {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-[1.1rem] font-semibold text-[#1F2937]">{title}</h3>
        <label className="relative inline-block w-11 h-6">
          <input type="checkbox" defaultChecked className="opacity-0 w-0 h-0 peer" />
          <span className="absolute cursor-pointer top-0 left-0 right-0 bottom-0 bg-gray-300 transition-all duration-400 rounded-[34px] before:absolute before:content-[''] before:h-[18px] before:w-[18px] before:left-[3px] before:bottom-[3px] before:bg-white before:transition-all before:duration-400 before:rounded-full peer-checked:bg-[#3A643B] peer-checked:before:translate-x-[20px]"></span>
        </label>
      </div>
      
      <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm">
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          <div className="flex-1 flex flex-col relative">
            <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-[#1F2937] z-10">{typeLabel.split(' ')[0]}</label>
            <input 
              type="text" 
              value={typeLabel === 'Product' ? 'Applies to all the products' : 'Applies to all the Doctors'}
              disabled
              className="border border-gray-200 p-4 rounded-lg text-gray-500 text-[0.95rem] w-full bg-white outline-none"
            />
          </div>
          <div className="flex-1 flex flex-col relative">
            <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-[#1F2937] z-10">Percentage <span className="text-red-500">*</span></label>
             <select className="border border-gray-200 p-4 rounded-lg text-gray-700 text-[0.95rem] w-full bg-white outline-none focus:border-[#3A643B] appearance-none cursor-pointer">
               <option value="" disabled selected>Please select a Percentage</option>
               <option value="10">10%</option>
               <option value="20">20%</option>
               <option value="30">30%</option>
               <option value="40">40%</option>
               <option value="50">50%</option>
             </select>
             <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
          </div>
        </div>
        <div className="flex justify-end">
           <button className="w-full md:w-auto bg-[#3A643B] text-white py-3 px-10 rounded-lg font-medium text-[0.95rem] transition-colors hover:bg-[#2f5230]">Update</button>
        </div>
      </div>
    </div>
  );
};

const CommissionTable = () => {
    
  const data = [
    { id: 1, name: 'Alina Mathew', commission: '30%', product: 'Nari Sandariya Malt', prodCommission: '30%', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' },
    { id: 2, name: 'Jack Rock', commission: '30%', product: 'Nari Sandariya Malt', prodCommission: '30%', img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100' },
    { id: 3, name: 'Alina Mathew', commission: '30%', product: 'Nari Sandariya Malt', prodCommission: '30%', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' },
    { id: 4, name: 'Alina Mathew', commission: '30%', product: 'Nari Sandariya Malt', prodCommission: '30%', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100' },
    { id: 5, name: 'Jack Rock', commission: '30%', product: 'Nari Sandariya Malt', prodCommission: '30%', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100' },
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
       <div className="flex justify-between items-center mb-8">
         <h3 className="text-[1.1rem] font-semibold text-[#1F2937]">Special Commission</h3>
         
         <div className="flex gap-3">
           <div className="bg-[#F3F4F6] rounded-lg py-2 px-4 flex items-center w-[250px]">
             <Search size={18} className="text-gray-400" />
             <input type="text" placeholder="Search here" className="border-none bg-transparent outline-none ml-2 w-full text-sm" />
           </div>
           
           <button className="w-10 h-10 rounded-lg flex items-center justify-center border border-gray-200 text-[#3A643B] bg-transparent transition-all hover:bg-gray-50"><Plus size={20} /></button>
           <button className="w-10 h-10 rounded-lg flex items-center justify-center border border-gray-200 text-[#3A643B] bg-transparent transition-all hover:bg-gray-50"><RotateCw size={18} /></button>
           <button className="w-10 h-10 rounded-lg flex items-center justify-center border border-gray-200 text-[#3A643B] bg-transparent transition-all hover:bg-gray-50"><Download size={18} /></button>
         </div>
       </div>
       
       <div className="mb-8 overflow-x-auto">
         <table className="w-full border-collapse">
           <thead>
             <tr>
               <th className="text-left p-4 font-semibold text-[#1F2937] text-sm">Doctor Name</th>
               <th className="text-left p-4 font-semibold text-[#1F2937] text-sm">Doctor's Commission</th>
               <th className="text-left p-4 font-semibold text-[#1F2937] text-sm">Product Name</th>
               <th className="text-left p-4 font-semibold text-[#1F2937] text-sm">Product's Commission</th>
               <th className="text-right p-4 font-semibold text-[#1F2937] text-sm pr-8">Action</th>
             </tr>
           </thead>
           <tbody>
             {data.map((row, i) => (
               <tr key={i}>
                 <td className="p-4 border-b border-gray-100 text-[#1F2937] text-[0.95rem]">
                   <div className="flex items-center gap-4">
                     <img src={row.img} alt={row.name} className="w-9 h-9 rounded-full object-cover" />
                     <span>{row.name}</span>
                   </div>
                 </td>
                 <td className="p-4 border-b border-gray-100 text-[#1F2937] text-[0.95rem]">{row.commission}</td>
                 <td className="p-4 border-b border-gray-100 text-[#1F2937] text-[0.95rem]">{row.product}</td>
                 <td className="p-4 border-b border-gray-100 text-[#1F2937] text-[0.95rem]">{row.prodCommission}</td>
                 <td className="p-4 border-b border-gray-100 text-[#1F2937] text-[0.95rem] text-right pr-8">
                   <button className="bg-transparent border-none cursor-pointer">
                     <Ticket size={18} color="black" fill="black" /> 
                   </button>
                 </td>
               </tr>
             ))}
           </tbody>
         </table>
       </div>
       
       <div className="flex justify-between items-center text-gray-500 text-[0.85rem]">
         <span>Rows per page: 5</span>
         <div className="flex gap-2 items-center">
           <button className="w-[30px] h-[30px] flex items-center justify-center rounded text-gray-500 hover:bg-gray-100"><ChevronLeft size={18} /></button>
           <button className="w-[30px] h-[30px] flex items-center justify-center rounded border border-[#3A643B] text-[#3A643B] font-semibold">1</button>
           <button className="w-[30px] h-[30px] flex items-center justify-center rounded text-gray-500 hover:bg-gray-100"><ChevronRight size={18} /></button>
         </div>
       </div>
    </div>
  );
};


const Commission = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-[1200px] mx-auto">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <div className="text-gray-500 font-medium">
          <span className="cursor-pointer">Affiliate</span>
          <span className="mx-2">{'>'}</span>
          <span className="text-[#3A643B] font-semibold">Commission</span>
        </div>
        
        <button 
            onClick={() => navigate('/affiliate/commission/add')}
            className="bg-[#3A643B] text-white py-3 px-6 rounded-lg font-medium text-sm transition-colors hover:bg-[#2f5230]"
        >
            Add Special Commission
        </button>
      </div>

      {/* Default Product Commission */}
      <CommissionCard title="Default Product Commission" typeLabel="Product" />

      {/* Default Doctor Commission */}
      <CommissionCard title="Default Doctor Commission" typeLabel="Doctor" />
      
      {/* Special Commission Table */}
      <CommissionTable />
    </div>
  );
};

export default Commission;
