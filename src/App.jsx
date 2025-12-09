import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Commission from './pages/Commission';
import Coupons from './pages/Coupons';
import PendingPayment from './pages/PendingPayment';
import PaymentHistory from './pages/PaymentHistory';
import AddSpecialCommission from './pages/AddSpecialCommission';
import AppCustomization from './pages/AppCustomization';
import { Routes, Route, Navigate } from 'react-router-dom';

function App() {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="flex flex-col h-screen overflow-hidden font-sans text-main bg-body">
      <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar isOpen={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />
        <main className="flex-1 overflow-y-auto p-4 md:p-8 w-full">
          <Routes>
            <Route path="/" element={<Navigate to="/affiliate/dashboard" replace />} />
            <Route path="/affiliate/dashboard" element={<Dashboard />} />
            <Route path="/affiliate/commission" element={<Commission />} />
            <Route path="/affiliate/coupons" element={<Coupons />} />
            <Route path="/affiliate/payment/pending" element={<PendingPayment />} />
            <Route path="/affiliate/payment/history" element={<PaymentHistory />} />
            <Route path="/affiliate/commission/add" element={<AddSpecialCommission />} />
            <Route path="/customization/app" element={<AppCustomization />} />
            <Route path="*" element={<div className="p-6 text-center text-gray-500">Page under construction via Antigravity</div>} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
