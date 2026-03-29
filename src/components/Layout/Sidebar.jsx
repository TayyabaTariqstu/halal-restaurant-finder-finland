// components/Layout/Sidebar.jsx
//This component renders the sidebar of the application, which includes the logo, navigation tabs for Restaurants, Mosques, Favorites, and Settings, and a button to add a new restaurant. 
import { UtensilsCrossed, Home, Heart, Settings, Plus } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-68 bg-emerald-50 h-full flex flex-col border-r border-emerald-100">
      {/* Header / Logo Section */}
      <div className="px-6 pt-5 pb-6">
        <h2 className="text-xl font-bold text-emerald-800 pl-1">Nordic Concierge</h2>
        <p className="text-xs text-emerald-600 mt-0.5 pl-1">Halal Finder Finland</p>
      </div>

      {/* Menu Items */}
      <div className="flex-1 px-3 py-2 space-y-1">
        {/* Restaurants - Active */}
        <div className="flex items-center gap-3 px-6 py-3.5 bg-emerald-100 rounded-2xl shadow-sm text-emerald-800 font-medium cursor-pointer border border-emerald-100">
          <UtensilsCrossed size={20} />
          <span>Restaurants</span>
        </div>


        {/* Mosques */}
        <div className="flex items-center gap-3 px-6 py-4 hover:bg-emerald-100 hover:shadow-sm rounded-2xl cursor-pointer text-emerald-700 transition-all">
          <Home size={20} className="text-emerald-900"/>
          <span>Mosques</span>
        </div>

        {/* Favorites */}
        <div className="flex items-center gap-3 px-6 py-4 hover:bg-emerald-100 hover:shadow-sm rounded-2xl cursor-pointer text-emerald-700 transition-all">
          <Heart size={20} className="text-emerald-900"/>
          <span>Favorites</span>
        </div>

        {/* Settings */}
        <div className="flex items-center gap-3 px-6 py-4 hover:bg-emerald-100 hover:shadow-sm rounded-2xl cursor-pointer text-emerald-700 transition-all">
          <Settings size={20} className="text-emerald-900"/>
          <span>Settings</span>
        </div>
      </div>

      {/* Add Restaurant Button - Fixed at bottom */}
      <div className="p-6 mt-auto">
        <button className="w-full bg-emerald-700 hover:bg-emerald-800 text-white py-4 rounded-2xl cursor-pointer font-medium flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
          <Plus size={20} />
          Add Restaurant
        </button>
      </div>
    </div>
  );
}