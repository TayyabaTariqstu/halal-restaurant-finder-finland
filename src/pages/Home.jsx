// Home.jsx
//This page serves as the main entry point of the application. It uses custom hooks to fetch restaurant data, manage filters, and find nearby restaurants. The component renders the header, sidebar, restaurant list panel, and map view. It also manages the state of the selected restaurant to display detailed information when a restaurant is clicked.
import { useState } from "react";
import { useRestaurants } from "../hooks/useRestaurants";
import { useRestaurantFilters } from "../hooks/useRestaurantFilters";
import { useNearMe } from "../hooks/useNearMe";

import Header from "../components/Layout/Header";
import Sidebar from "../components/Layout/Sidebar";
import RestaurantList from "../components/Restaurant/RestaurantListPanel";   
import MapView from "../components/Map/MapView";
import SelectedResultPanel from "../components/Map/SelectedResultPanel";


export default function Home() {
  const { restaurants, loading, error } = useRestaurants();

  const {
    search,
    setSearch,
    selectedCuisine,
    setSelectedCuisine,
    cuisines,
    filteredRestaurants,
  } = useRestaurantFilters(restaurants);

  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  // Near Me Hook
  const { findNearest, loading: nearMeLoading } = useNearMe(restaurants);

  const handleNearMe = () => {
    findNearest((nearest) => {
      setSelectedRestaurant(nearest);
    });
  };

  const handleRestaurantClick = (restaurant) => {
    setSelectedRestaurant(restaurant);
  };

  if (loading) return <div className="flex h-screen items-center justify-center text-2xl">Loading Verdant Halal...</div>;
  if (error) return <div className="p-10 text-red-500 text-center">{error}</div>;

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-50">
      {/* Header */}
      <Header
        search={search}
        setSearch={setSearch}
        handleNearMe={handleNearMe}
        nearMeLoading={nearMeLoading}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Restaurant List Panel */}
        <RestaurantList
          cuisines={cuisines}
          selectedCuisine={selectedCuisine}
          setSelectedCuisine={setSelectedCuisine}
          filteredRestaurants={filteredRestaurants}
          onRestaurantClick={handleRestaurantClick}
        />

        {/* Map Area */}
        <div className="flex-1 relative">
          <MapView
            restaurants={filteredRestaurants}
            selectedRestaurant={selectedRestaurant}
            onSelect={setSelectedRestaurant}
          />

          <SelectedResultPanel
            restaurant={selectedRestaurant}
            onClose={() => setSelectedRestaurant(null)}
          />
        </div>
      </div>
    </div>
  );
}