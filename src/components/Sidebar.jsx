import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  UserRound, 
  Users, 
  Calendar, 
  Shapes, 
  Ticket, 
  FileText, 
  Share2, 
  MessageSquare,
  ChevronDown,
  ChevronRight,
  Menu
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = ({ isOpen, closeSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [expanded, setExpanded] = useState({ Affiliate: true, Payment: true, Customization: true });

  const toggleExpand = (name, e) => {
    e?.stopPropagation();
    setExpanded(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/affiliate/dashboard' },
    { name: 'Doctors', icon: UserRound, path: '/doctors' },
    { name: 'Patients', icon: Users, path: '/patients',
      hasChildren: true,
      children: [] // Placeholder for standard chevron behavior if needed, or remove hasChildren if no children
    },
    { name: 'Appointments', icon: Calendar, path: '/appointments' },
    { name: 'Speciality', icon: Shapes, path: '/speciality' },
    { name: 'Coupons', icon: Ticket, path: '/coupons' },
    { name: 'Concerns', icon: FileText, path: '/concerns' },
    { name: 'Referral', icon: Share2, path: '/referral' },
    { 
      name: 'Customization', 
      icon: MessageSquare, 
      hasChildren: true,
      children: [
        { name: 'Web', path: '/customization/web' },
        { name: 'App', path: '/customization/app' },
      ]
    },
    { 
      name: 'Affiliate', 
      icon: MessageSquare, 
      hasChildren: true,
      children: [
        { name: 'Dashboard', path: '/affiliate/dashboard' },
        { name: 'Commission', path: '/affiliate/commission' },
        { name: 'Coupons', path: '/affiliate/coupons' },
        { 
             name: 'Payment', 
             hasChildren: true,
             children: [
                { name: 'Pending Payment', path: '/affiliate/payment/pending' },
                { name: 'Payment History', path: '/affiliate/payment/history' },
             ]
        },
        { name: 'Sales', path: '/affiliate/sales' },
        { name: 'Doctors', path: '/affiliate/doctors' },
      ]
    },
  ];

  const handleNavigation = (item) => {
    if (item.hasChildren) {
      toggleExpand(item.name);
    } else {
      navigate(item.path);
    }
  };

  const isPathActive = (path) => location.pathname === path;
  
  const isParentActive = (item) => {
     if (item.path && isPathActive(item.path)) return true;
     if (item.children) {
         return item.children.some(child => {
             if (child.hasChildren) return isParentActive(child);
             return isPathActive(child.path);
         });
     }
     return false;
  };

  const renderNavItems = (items, level = 0) => {
    return (
      <ul className={`list-none ${level > 0 ? 'ml-0' : ''}`}>
        {items.map((item) => {
          const isActive = isPathActive(item.path);
          const isParent = isParentActive(item);
          const activeStyle = isActive || (item.hasChildren && isParent) ? 'text-[#3A643B]' : 'text-gray-600';
          
          return (
            <li key={item.name} className="mb-2">
             <div 
                className={`flex items-center justify-between p-3 cursor-pointer transition-all hover:bg-gray-50
                  ${level === 0 ? 'rounded-xl' : 'rounded-lg py-2'}
                `}
                onClick={(e) => {
                   if (item.hasChildren) toggleExpand(item.name, e);
                   else {
                       e.stopPropagation();
                       navigate(item.path);
                       closeSidebar && closeSidebar();
                   }
                }}
              >
                <div className="flex items-center gap-4">
                  {level === 0 && (
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 shrink-0">
                        <item.icon size={20} className="stroke-[1.5]" />
                      </div>
                  )}
                  <span className={`font-medium text-[0.95rem] ${activeStyle} ${level > 0 ? 'pl-14' : ''}`}>
                    {item.name}
                  </span>
                </div>
                
                {(item.hasChildren || item.name === 'Patients') && (
                  <div className="text-gray-400">
                     {/* Hardcoding Patients to show arrow down/right even if no children logic mostly for UI match */}
                     {item.children && expanded[item.name] ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  </div>
                )}
              </div>

              {item.hasChildren && expanded[item.name] && (
                  <div className="mt-1">
                      {renderNavItems(item.children, level + 1)}
                  </div>
              )}
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/50 z-20 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={closeSidebar}
      />
      <aside className={`
        w-[280px] bg-white mt-2 rounded-tr-[40px] flex flex-col overflow-hidden shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-30
        fixed md:static inset-y-0 left-0 h-[calc(100vh-1rem)] md:h-auto
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-[110%] md:translate-x-0'}
      `}>
        <nav className="flex-1 overflow-y-auto px-6 py-6 scrollbar-hide">
          <div className="text-[18px] text-gray-900 font-semibold mb-4 pl-1">Main</div>
          {renderNavItems(navItems)}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
