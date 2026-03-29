// components/Map/SelectedResultPanel.jsx
//This component displays detailed information about the selected restaurant in a panel on the map. 
import { Clock, Phone, Car, ArrowRight } from "lucide-react";

export default function SelectedResultPanel({ restaurant, onClose }) {
  if (!restaurant) return null;

  return (
    <div className="absolute top-6 right-6 w-80 bg-gray-100 rounded-3xl shadow-2xl overflow-hidden z-1100">
      {/* Header */}
      <div className="p-5 flex items-center gap-4">
        <div className="w-10 h-10 bg-emerald-600 rounded-2xl flex items-center justify-center">
          <span className="text-white text-2xl">🍽️</span> 
        </div>
        <div className="flex-1">
          <div className="uppercase text-xs tracking-[1px] font-semibold text-emerald-600">SELECTED RESULT</div>
          <h3 className="font-semibold text-2xl leading-tight">{restaurant.name}</h3>
        </div>
        <button 
          onClick={onClose}
          className="text-4xl text-gray-300 hover:text-gray-700 -mt-2 cursor-pointer"
        >
          ×
        </button>
      </div>

      {/* Details with Lucide Icons */}
      <div className="p-5 space-y-5 text-gray-700">
        <div className="flex items-center gap-4">
          <Clock className="w-5 h-5 text-emerald-600" />
          <span className="text-base">Open until 22:00</span>
        </div>

        <div className="flex items-center gap-4">
          <Phone className="w-5 h-5 text-emerald-600" />
          <span className="text-base">{restaurant.phone || "+358 40 123 4567"}</span>
        </div>

        <div className="flex items-center gap-4">
          <Car className="w-5 h-5 text-emerald-600" />
          <span className="text-base">4 min • 1.2km</span>
        </div>
      </div>

      {/* Get Directions Button */}
      <div className="px-6 pb-6">
        <button className="w-full bg-emerald-700 hover:bg-emerald-800 py-4 rounded-2xl text-white font-semibold flex items-center justify-center gap-3 transition-all text-lg">
          <ArrowRight className="w-5 h-5" />
          Get Directions
        </button>
      </div>
    </div>
  );
}