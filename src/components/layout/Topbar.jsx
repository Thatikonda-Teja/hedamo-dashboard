import { Menu, Search, Plus } from "lucide-react";
import { useLocation } from "react-router-dom";

const TopBar = ({ sidebarOpen, setSidebarOpen, searchQuery, setSearchQuery, setShowAddForm }) => {
  const location = useLocation();
  const isProductPage = location.pathname === "/products";

  return (
    <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-3 sticky top-0 z-30 w-full">
      <div className="flex items-center justify-between gap-4">
        {/* LEFT SECTION */}
        <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-600 hover:text-gray-800 md:hidden"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="relative flex-1 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              disabled={isProductPage} // disable input on Product page
              className={`pl-10 pr-4 py-2 w-full border rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:border-transparent
                ${isProductPage ? "bg-gray-200 cursor-not-allowed text-gray-500" : "border-gray-300 text-gray-900"} 
              `}
            />
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
          {/* Only show Add Product button if NOT on Product page */}
          {!isProductPage && (
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
            >
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline font-medium">Add Product</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopBar;
