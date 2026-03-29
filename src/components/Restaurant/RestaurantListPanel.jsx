//This component includes a cuisine filter and an "Open Now" button . Each restaurant is displayed as a card, and clicking on a card will navigate to a detailed view of that restaurant. The component receives the list of cuisines, the selected cuisine, the function to update the selected cuisine, and the filtered list of restaurants as props from its parent component.
import CuisineFilter from "../Filters/CuisineFilter";
import RestaurantCard from "./RestaurantCard";
import { useNavigate } from "react-router-dom";

export default function RestaurantListPanel({
    cuisines,
    selectedCuisine,
    setSelectedCuisine,
    filteredRestaurants,
}) {
    const navigate = useNavigate();

    const handleRestaurantClick = (restaurant) => {
        
        const restaurantId = restaurant.id || restaurant.name;
        navigate(`/restaurant/${restaurantId}`);
    };

    return (
        <div className="w-115 bg-gray-70 border-r overflow-y-auto scrollbar-hide p-8">
            <h1 className="text-3xl font-bold mb-8 text-emerald-800">Top Halal Restaurants</h1>

            {/* Filters */}
            <div className="flex flex-wrap gap-3 mb-8">
                <CuisineFilter
                    cuisines={cuisines}
                    selectedCuisine={selectedCuisine}
                    setSelectedCuisine={setSelectedCuisine}
                />

                {/* Open Now Button */}
                <button
                    className="px-6 py-2 rounded-3xl text-sm font-medium bg-gray-100 hover:bg-emerald-100 border border-transparent transition-all cursor-pointer"
                >
                    Open Now
                </button>
            </div>

            {/* Restaurant Cards */}
            <div className="space-y-8">
                {filteredRestaurants.length > 0 ? (
                    filteredRestaurants.map((restaurant, index) => (
                        <RestaurantCard
                            key={index}
                            restaurant={restaurant}
                            onClick={() => handleRestaurantClick(restaurant)}   
                        />
                    ))
                ) : (
                    <p className="text-gray-500 text-center py-12">No restaurants found.</p>
                )}
            </div>
        </div>
    );
}