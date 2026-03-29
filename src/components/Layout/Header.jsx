// components/Layout/Header.jsx
//This component renders the header of the application, which includes the logo, navigation tabs, search bar, "Near Me" button, and profile icon.  The "Near Me" button triggers a function to find the nearest restaurant based on the user's current location. 
import { MapPin, User, Search } from "lucide-react";
import { useState } from "react";
import SearchFilter from "../Filters/SearchFilter";

export default function Header({ search, setSearch, handleNearMe, nearMeLoading = false,
    hideSearch = false }) {

    const [activeTab, setActiveTab] = useState("Discover");

    const tabs = ["Discover", "Favorites", "Recent"];

    return (
        <nav className="h-16 bg-emerald-50 border-b border-emerald-100 flex items-center px-8 justify-between">
            {/* Left Side - Logo + Navigation */}
            <div className="flex items-center gap-12">
                {/* Logo */}
                <div>
                    <span className="text-2xl font-bold text-emerald-700 tracking-tight cursor-pointer">Verdant Halal</span>
                </div>

                {/* Navigation Tabs with Hover Underline */}
                <div className="flex items-center gap-8 text-m font-medium">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`relative pb-1 transition-all duration-200 group cursor-pointer ${activeTab === tab
                                ? "text-emerald-700"
                                : "text-gray-600 hover:text-gray-900"
                                }`}
                        >
                            {tab}
                            <span
                                className={`absolute bottom-0 left-0 h-0.5 bg-emerald-700 transition-all duration-300 ${activeTab === tab
                                    ? "w-full"
                                    : "w-0 group-hover:w-full"
                                    }`}
                            />
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-4">
                {/* Search Field - sirf hideSearch false hone par dikhega */}
                {!hideSearch && (
                    <div className="relative w-80">
                        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400">
                            <Search size={18} />
                        </div>
                        <input
                            type="text"
                            placeholder="Search Helsinki..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-gray-100 border border-transparent focus:border-emerald-300 rounded-3xl py-3 pl-12 pr-5 text-sm focus:outline-none"
                        />
                    </div>
                )}

                {/* Near Me Button */}
                <button
                    onClick={handleNearMe}
                    className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-6 h-11 rounded-3xl text-sm font-medium transition-all active:scale-[0.98] cursor-pointer"
                >
                    <MapPin size={18} />
                    Near Me
                </button>

                {/* Profile Icon */}
                <div className="w-9 h-9 bg-white border border-gray-200 rounded-2xl flex items-center justify-center cursor-pointer hover:border-emerald-800 hover:bg-gray-50 transition-all ">
                    <User size={18} className="text-emerald-800" />
                </div>
            </div>
        </nav>
    );
}