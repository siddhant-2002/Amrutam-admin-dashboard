import React from 'react';
import { ChevronDown } from 'lucide-react';

const SelectInput = ({ label, placeholder, required = false }) => (
  <div className="flex flex-col relative flex-1">
    <label className="absolute -top-2.5 left-4 bg-white px-1.5 text-xs font-bold text-[#1F2937] z-10">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="border border-gray-200 p-4 rounded-xl text-[0.95rem] w-full bg-white flex items-center justify-between cursor-pointer text-gray-400 hover:border-gray-300 transition-colors">
      {placeholder}
      <ChevronDown size={18} className="text-gray-400" />
    </div>
  </div>
);

const AddSpecialCommission = () => {
  return (
    <div className="max-w-[1200px] mx-auto h-full flex flex-col">
      {/* Header Section */}
      <div className="mb-8">
        <div className="text-gray-500 font-medium text-sm mb-6">
          <span className="cursor-pointer">Affiliate</span>
          <span className="mx-2">{'>'}</span>
          <span className="cursor-pointer">Commission</span>
          <span className="mx-2">{'>'}</span>
          <span className="text-[#3A643B] font-semibold">Special Commission</span>
        </div>
        
        <h1 className="text-xl font-bold text-[#1F2937]">Add Special Commission</h1>
      </div>

      {/* Form Card */}
      <div className="bg-white p-8 rounded-2xl shadow-sm flex-1 max-h-[400px]">
        <div className="flex flex-col gap-8">
            {/* Row 1 */}
            <div className="flex flex-col md:flex-row gap-8">
                <SelectInput label="Product" placeholder="Please Select a Product" required />
                <SelectInput label="Percentage" placeholder="Please select a Percentage" required />
            </div>

            {/* Row 2 */}
            <div className="flex flex-col md:flex-row gap-8">
                <SelectInput label="Doctor" placeholder="Please select a Doctor" required />
                <SelectInput label="Percentage" placeholder="Please select a Percentage" required />
            </div>
            
            {/* Action Button */}
            <div className="flex justify-end mt-8">
                <button className="bg-[#3A643B] text-white py-3 px-16 rounded-lg font-medium text-[0.95rem] transition-colors hover:bg-[#2f5230]">
                    Add
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AddSpecialCommission;
