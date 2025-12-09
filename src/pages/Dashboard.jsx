import React, { useState } from 'react';
import { 
  ArrowUp, 
  ArrowDown 
} from 'lucide-react';

const StatCard = ({ title, value, unit, icon, colorClass }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm flex flex-col gap-4">
    <div className="font-medium text-gray-500 text-[0.95rem]">{title}</div>
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${colorClass}`}>
        <img src={icon} alt="" className="w-24 h-24 object-contain" />
      </div>
      <div className="flex items-baseline">
        <span className="text-3xl font-bold text-gray-900">{value}</span>
        {unit && <span className="text-gray-500 text-sm ml-1">/{unit}</span>}
      </div>
    </div>
  </div>
);

const DoctorItem = ({ rank, name, specialty, image, trend, trendValue }) => (
  <div className="flex items-center py-4 border-b border-gray-100 last:border-b-0">
    <div className="w-8 text-gray-900 font-medium">{rank}.</div>
    <img src={image} alt={name} className="w-11 h-11 rounded-full object-cover mr-4" />
    <div className="flex-1">
      <div className="font-semibold text-gray-900 mb-0.5">{name}</div>
      <div className="text-[0.85rem] text-gray-500">{specialty}</div>
    </div>
    <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
        trend === 'up' ? 'bg-[#D1FAE5] text-green-600' : 'bg-[#FEE2E2] text-red-600'
    }`}>
      {trend === 'up' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
      <span>{trendValue}</span>
    </div>
  </div>
);

const ProductItem = ({ rank, name, image }) => (
  <div className="flex items-center py-4 border-b border-gray-100 last:border-b-0">
     <div className="w-8 text-gray-900 font-medium">{rank}.</div>
    <img src={image} alt={name} className="w-11 h-11 rounded-lg object-cover mr-4" />
    <div className="flex-1">
      <div className="font-medium text-gray-900">{name}</div>
    </div>
  </div>
);

const Dashboard = () => {
  const [activePeriod, setActivePeriod] = useState('Month So Far');

  const periods = ['Today So Far', 'Week So Far', 'Month So Far', 'Custom'];

  return (
    <div className="max-w-[1200px] mx-auto">
      {/* Breadcrumb */}
      <div className="mb-8 text-gray-500 font-medium">
        <span className="cursor-pointer">Affiliate</span>
        <span className="mx-2">{'>'}</span>
        <span className="text-[#3A643B] font-semibold">Dashboard</span>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl flex overflow-x-auto md:overflow-visible gap-2 mb-8 shadow-sm scrollbar-hide">
        {periods.map(period => (
          <button 
            key={period} 
            className={`min-w-[120px] md:min-w-0 flex-1 p-4 text-base cursor-pointer font-medium rounded-xl transition-all hover:bg-gray-50 whitespace-nowrap ${
                activePeriod === period 
                ? 'text-[#3A643B] bg-transparent relative after:content-[""] after:absolute after:bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-10 after:h-[3px] after:bg-[#3A643B] after:rounded-sm' 
                : 'text-gray-500 bg-transparent'
            }`}
            onClick={() => setActivePeriod(period)}
          >
            {period}
          </button>
        ))}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6 mb-8">
        <StatCard 
          title="Total Coupons clicks" 
          value="255" 
          unit="month" 
          icon="/calender.svg" 
          colorClass="bg-[#EDF5EE] text-[#3A643B]"
        />
        <StatCard 
          title="Total Orders" 
          value="55" 
          unit="month" 
          icon="/exchange.svg" 
          colorClass="bg-[#FFFBE2] text-yellow-600" 
        />
        <StatCard 
          title="Total Revenue" 
          value="5,540" 
          unit="month" 
          icon="/wallet.svg" 
          colorClass="bg-[#EDF5EE] text-[#3A643B]"
        />
        <StatCard 
          title="Total Doctors" 
          value="5" 
          unit="month" 
          icon="/person.svg" 
          colorClass="bg-[#EDF5EE] text-[#3A643B]"
        />
      </div>

      {/* Lists Grid */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8">
        <div>
          <h3 className="text-lg font-bold mb-4 text-gray-900">Top Affiliate Doctors</h3>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <DoctorItem 
              rank={1} 
              name="Dr. Meenal" 
              specialty="Gynecology + 2 others" 
              image="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=100"
              trend="up"
              trendValue="+8%"
            />
            <DoctorItem 
              rank={2} 
              name="Dr. Pallav" 
              specialty="Gynecology + 2 others" 
              image="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100"
              trend="up"
              trendValue="+1%"
            />
            <DoctorItem 
              rank={3} 
              name="Dr. Sapna" 
              specialty="Gynecology + 2 others" 
              image="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=100"
              trend="down"
              trendValue="-2%"
            />
          </div>
        </div>

        <div>
           <h3 className="text-lg font-bold mb-4 text-gray-900">Top Affiliate Products</h3>
           <div className="bg-white p-6 rounded-xl shadow-sm">
             <ProductItem 
               rank={1}
               name="Amrutam Nari Sondarya Malt"
               image="/p1.svg" 
             />
             <ProductItem 
               rank={2}
               name="Amrutam Bhringraj Hair Therapy"
               image="/p2.svg"
             />
             <ProductItem 
               rank={3}
               name="Amrutam Lozenge Malt"
               image="/p3.svg"
             />
           </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
