import Logo from "../../public/Logo.png"

const Navbar = () => {
  return (
    <nav className="w-full bg-[#00A67E] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Left: Logo + Brand */}
        <div className="flex items-center gap-3">
          <div   style={{ backgroundImage: `url(${Logo})` }} className="bg-center bg-cover bg-no-repeat h-10 w-10 rounded-full  flex items-center justify-center font-bold text-lg">
            
          </div>
          <div className="leading-tight">
            <h1 className="text-lg font-semibold">
              Shree Anandhaas Sweets
            </h1>
            <p className="text-xs text-emerald-100">
              Review Management
            </p>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative hover:bg-emerald-500 p-2 rounded-full transition">
            🔔
            <span className="absolute -top-1 -right-1 h-4 w-4 text-[10px] bg-red-500 rounded-full flex items-center justify-center">
              3
            </span>
          </button>

          {/* Profile */}
          <div className="flex items-center gap-2 cursor-pointer hover:bg-emerald-500 px-3 py-2 rounded-lg transition">
            <div className="h-8 w-8 rounded-full bg-white text-[#00A67E] flex items-center justify-center font-semibold">
              A
            </div>
            <span className="hidden sm:block text-sm">
              Admin
            </span>
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
