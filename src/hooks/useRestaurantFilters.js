//This hook manages the state and logic for filtering the list of restaurants based on user input. It provides a search term, selected cuisine, and the resulting filtered list of restaurants that match the criteria. It also computes the unique list of cuisines available from the restaurant data for use in the cuisine filter.

import { useState, useMemo } from "react";

export function useRestaurantFilters(restaurants) {
  const [search, setSearch] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("All");

  // Unique cuisines
  const cuisines = useMemo(() => {
    const uniqueCuisines = ["All", ...new Set(restaurants.map(r => r.cuisine).filter(Boolean))];
    return uniqueCuisines;
  }, [restaurants]);

  // Filtering logic
  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((r) => {
      const matchesSearch =
        (r.name || "").toLowerCase().includes(search.toLowerCase()) ||
        (r.city || "").toLowerCase().includes(search.toLowerCase());

      const matchesCuisine = selectedCuisine === "All" || r.cuisine === selectedCuisine;

      return matchesSearch && matchesCuisine;
    });
  }, [restaurants, search, selectedCuisine]);

  return {
    search,
    setSearch,
    selectedCuisine,
    setSelectedCuisine,
    cuisines,
    filteredRestaurants,
  };
}