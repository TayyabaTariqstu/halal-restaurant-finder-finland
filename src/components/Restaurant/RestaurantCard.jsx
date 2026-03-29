//This component renders a card for each restaurant in the list.  The card also includes an image that is determined based on the restaurant's name using the getRestaurantImage utility function. When the card is clicked, it triggers the onClick function passed as a prop, which typically opens the restaurant's location on the map.
import { getRestaurantImage } from "../../utils/getRestaurantImage";   

export default function RestaurantCard({ restaurant, onClick }) {
  const isCertified = restaurant.halal_status?.toLowerCase().includes("certified") ||
                      restaurant.halal_status?.toLowerCase().includes("verified");

  const restaurantImage = getRestaurantImage(restaurant);

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all cursor-pointer overflow-hidden border border-gray-100"
    >
      <div className="relative h-52">
        <img
          src={restaurantImage}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        {/* Halal Badge */}
        <div className={`absolute top-4 right-4 px-4 py-1 text-xs font-bold rounded-3xl text-white shadow-md ${isCertified ? "bg-emerald-600" : "bg-amber-500"}`}>
          {isCertified ? "VERIFIED HALAL" : "HALAL FRIENDLY"}
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-semibold line-clamp-1">{restaurant.name}</h3>
          <div className="bg-emerald-100 text-emerald-700 text-sm px-3 py-1 rounded-2xl flex items-center gap-1 font-medium">
            ★ <span>{restaurant.rating || "4.8"}</span>
          </div>
        </div>

        <p className="text-gray-500 text-sm mt-1">
          {restaurant.cuisine} • {restaurant.distance || "1.2km away"}
        </p>

        <div className="flex gap-2 mt-4">
          <span className="bg-gray-100 text-gray-600 text-xs px-4 py-2 rounded-3xl font-medium">
            {(restaurant.cuisine || "").toUpperCase()}
          </span>
          <span className="bg-gray-100 text-gray-600 text-xs px-4 py-2 rounded-3xl font-medium">
            DINING
          </span>
        </div>
      </div>
    </div>
  );
}