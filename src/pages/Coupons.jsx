import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  RotateCw, 
  Download, 
  ChevronLeft, 
  ChevronRight,
  Ticket
} from 'lucide-react';

const InputGroup = ({ label, placeholder, value, required = false, fullWidth = false }) => (
  <div className={`flex flex-col relative ${fullWidth ? 'w-full' : 'flex-1'}`}>
    <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-bold text-[#1F2937] z-10">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className={`border border-gray-200 p-3.5 rounded-lg text-[0.9rem] w-full bg-white flex items-center justify-between ${value ? 'text-gray-500' : 'text-gray-400'}`}>
      {value || placeholder}
      <ChevronRight size={16} className="text-gray-400 rotate-90" />
    </div>
  </div>
);

const ToggleSwitch = () => (
  <label className="relative inline-block w-11 h-6">
    <input type="checkbox" defaultChecked className="opacity-0 w-0 h-0 peer" />
    <span className="absolute cursor-pointer top-0 left-0 right-0 bottom-0 bg-gray-300 transition-all duration-400 rounded-[34px] before:absolute before:content-[''] before:h-[18px] before:w-[18px] before:left-[3px] before:bottom-[3px] before:bg-white before:transition-all before:duration-400 before:rounded-full peer-checked:bg-[#3A643B] peer-checked:before:translate-x-[20px]"></span>
  </label>
);

const DefaultCouponsCard = () => {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-[1.1rem] font-semibold text-[#1F2937]">Default Coupons</h3>
        <ToggleSwitch />
      </div>
      
      <div className="bg-white p-8 rounded-xl shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
           <InputGroup label="Doctor Name" value="Applies to all the Doctors" />
           <InputGroup label="Usage Limit" placeholder="Please select a Percentage" required />
           <InputGroup label="Percentage" placeholder="Please select a Percentage" required />
        </div>
        <div className="flex justify-end">
           <button className="bg-[#3A643B] text-white py-3 px-12 rounded-lg font-medium text-[0.95rem] transition-colors hover:bg-[#2f5230]">Update</button>
        </div>
      </div>
    </div>
  );
};

const DefaultCartDiscountCard = () => {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-[1.1rem] font-semibold text-[#1F2937]">Default Cart Discount</h3>
        <ToggleSwitch />
      </div>
      
      <div className="bg-white p-8 rounded-xl shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
           <InputGroup label="Product Name" placeholder="Please Select a Product" required />
           <InputGroup label="Doctor Name" placeholder="Please select a Percentage" required />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
           <InputGroup label="Usage Limit" placeholder="Please select a Doctor" required />
           <InputGroup label="Discount" placeholder="Please select a Percentage" required />
        </div>
        <div className="flex justify-end">
           <button className="bg-[#3A643B] text-white py-3 px-12 rounded-lg font-medium text-[0.95rem] transition-colors hover:bg-[#2f5230]">Update</button>
        </div>
      </div>
    </div>
  );
};

const SpecialCouponsTable = () => {
  const data = [
    { id: 1, name: 'Alina Mathew', product: 'Nari Sandariya Malt', usage: '1', percentage: '30%', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' },
    { id: 2, name: 'Jack Rock', product: 'Nari Sandariya Malt', usage: '10', percentage: '30%', img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100' },
    { id: 3, name: 'Alina Mathew', product: 'Nari Sandariya Malt', usage: '4', percentage: '30%', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' },
    { id: 4, name: 'Alina Mathew', product: 'Nari Sandariya Malt', usage: '20', percentage: '30%', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100' },
    { id: 5, name: 'Jack Rock', product: 'Nari Sandariya Malt', usage: '6', percentage: '30%', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100' },
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
       <div className="flex justify-between items-center mb-8">
         <div className="flex items-center gap-4">
             <h3 className="text-[1.1rem] font-semibold text-[#1F2937]">Special Coupons</h3>
             <div className="bg-[#F3F4F6] rounded-lg py-2 px-4 flex items-center w-[250px]">
                 <Search size={18} className="text-gray-400" />
                 <input type="text" placeholder="Search here" className="border-none bg-transparent outline-none ml-2 w-full text-sm text-gray-600 placeholder:text-gray-400" />
            </div>
         </div>
         
         <div className="flex gap-3">
           <button className="w-9 h-9 rounded-lg flex items-center justify-center border border-gray-200 text-[#3A643B] bg-transparent transition-all hover:bg-gray-50"><Plus size={18} /></button>
           <button className="w-9 h-9 rounded-lg flex items-center justify-center border border-gray-200 text-[#3A643B] bg-transparent transition-all hover:bg-gray-50"><RotateCw size={16} /></button>
           <button className="w-9 h-9 rounded-lg flex items-center justify-center border border-gray-200 text-[#3A643B] bg-transparent transition-all hover:bg-gray-50"><Download size={16} /></button>
         </div>
       </div>
       
       <div className="mb-8 overflow-x-auto">
         <table className="w-full border-collapse">
           <thead>
             <tr>
               <th className="text-left p-4 pl-6 font-semibold text-[#1F2937] text-[0.9rem] w-[25%]">Doctor Name</th>
               <th className="text-left p-4 font-semibold text-[#1F2937] text-[0.9rem] w-[25%]">Product Name</th>
               <th className="text-center p-4 font-semibold text-[#1F2937] text-[0.9rem] w-[20%]">Usage Limit</th>
               <th className="text-center p-4 font-semibold text-[#1F2937] text-[0.9rem] w-[15%]">Percentage</th>
               <th className="text-right p-4 pr-8 font-semibold text-[#1F2937] text-[0.9rem] w-[15%]">Action</th>
             </tr>
           </thead>
           <tbody>
             {data.map((row, i) => (
               <tr key={i} className="hover:bg-gray-50/50">
                 <td className="p-4 pl-6 border-b border-gray-100 text-[#1F2937] text-[0.95rem]">
                   <div className="flex items-center gap-3">
                     <img src={row.img} alt={row.name} className="w-9 h-9 rounded-full object-cover" />
                     <span className="font-medium text-sm">{row.name}</span>
                   </div>
                 </td>
                 <td className="p-4 border-b border-gray-100 text-[#1F2937] text-[0.9rem] font-medium">{row.product}</td>
                 <td className="p-4 border-b border-gray-100 text-[#1F2937] text-[0.9rem] text-center">{row.usage}</td>
                 <td className="p-4 border-b border-gray-100 text-[#1F2937] text-[0.9rem] text-center">{row.percentage}</td>
                 <td className="p-4 border-b border-gray-100 text-right pr-8">
                   <button className="bg-transparent border-none cursor-pointer inline-flex items-center justify-center">
                     <Ticket size={20} className="fill-black text-black" /> 
                   </button>
                 </td>
               </tr>
             ))}
           </tbody>
         </table>
       </div>
       
       <div className="flex justify-between items-center text-gray-500 text-[0.8rem] px-2">
         <span>Rows per page: 5</span>
         <div className="flex gap-2 items-center">
           <button className="w-7 h-7 flex items-center justify-center rounded text-gray-500 hover:bg-gray-100"><ChevronLeft size={16} /></button>
           <button className="w-7 h-7 flex items-center justify-center rounded border border-[#3A643B] text-[#3A643B] font-semibold bg-white">1</button>
           <button className="w-7 h-7 flex items-center justify-center rounded text-gray-500 hover:bg-gray-100"><ChevronRight size={16} /></button>
         </div>
       </div>
    </div>
  );
};

const Coupons = () => {
  return (
    <div className="max-w-[1200px] mx-auto">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <div className="text-gray-500 font-medium text-sm">
          <span className="cursor-pointer">Affiliate</span>
          <span className="mx-2">{'>'}</span>
          <span className="text-[#3A643B] font-semibold">Coupons</span>
        </div>
        
        <button className="bg-[#3A643B] text-white py-3 px-6 rounded-lg font-medium text-sm transition-colors hover:bg-[#2f5230]">Add Special Coupon</button>
      </div>

      <DefaultCouponsCard />
      
      <DefaultCartDiscountCard />
      
      <SpecialCouponsTable />
    </div>
  );
};

export default Coupons;
