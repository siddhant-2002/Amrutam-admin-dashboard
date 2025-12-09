

const Header = ({ toggleSidebar }) => {
  return (
    <header className="h-20 flex items-center justify-between px-4 md:px-8 bg-white shadow-sm z-20 relative">
      <div className="flex items-center gap-4 md:gap-10">
        <div className="flex items-center gap-2">
             <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden shrink-0">
                <img src="/logo.svg" alt="Amrutam" className="w-full h-full object-contain" />
             </div>
             <img src="/Amrutam Logo.svg" alt="Amrutam" className="h-8 md:h-10 object-contain hidden md:block" />
             <img 
               src="/menu.svg" 
               alt="menu" 
               className="text-gray-600 cursor-pointer w-6 h-6 " 
               onClick={toggleSidebar}
             />
        </div>

        <div className="hidden md:flex items-center bg-[#F3F7F4] py-2.5 px-5 gap-2 rounded-lg w-[250px] text-gray-400">
         <img src="/search.svg" alt="search" />
        <input 
            type="text" 
            placeholder="Search here" 
            className="border-none bg-transparent outline-none  w-full text-[0.95rem] text-gray-500 placeholder:text-[#AAB7B0] placeholder:font-normal" 
        />
      </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative cursor-pointer">
          <img src='/mail.svg' alt="mail" className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-600 rounded-full border-2 border-white"></span>
        </div>
        <div className="relative cursor-pointer">
          <img src='/bell.svg' alt="bell" className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-600 rounded-full border-2 border-white"></span>
        </div>
        
        <div className="flex items-center gap-4 ml-4 mr-2">
          <div className="text-right hidden md:block">
            <div className="font-bold text-base text-[#3A643B]">Liam Michael</div>
            <div className="text-xs text-gray-400 font-medium">Admin</div>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" 
            alt="User" 
            className="w-10 h-10 md:w-12 md:h-12 rounded-2xl object-cover" 
          />
        </div>
        
        <div className="cursor-pointer text-gray-400">
          <img src="/settings.svg" size={30} className="fill-gray-400 text-gray-400" />
        </div>
      </div>
    </header>
  );
};

export default Header;
