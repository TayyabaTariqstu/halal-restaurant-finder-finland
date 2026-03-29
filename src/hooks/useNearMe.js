//This hook manages the logic for finding the nearest restaurant to the user's current location. It uses the Geolocation API to get the user's coordinates and the geolib library to calculate distances between the user and each restaurant. 
import { useState, useCallback } from "react";
import { getDistance } from "geolib";

export function useNearMe(restaurants) {
  const [loading, setLoading] = useState(false);

  const findNearest = useCallback((onSuccess) => {
    if (!restaurants || restaurants.length === 0) {
      alert("No restaurants available.");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const userLoc = {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        };

        const nearest = [...restaurants]
          .map((r) => ({
            ...r,
            distance: getDistance(userLoc, {
              latitude: parseFloat(r.lat || 0),
              longitude: parseFloat(r.lng || 0),
            }),
          }))
          .sort((a, b) => a.distance - b.distance)[0];

        setLoading(false);
        onSuccess(nearest);
      },
      (err) => {
        console.error("Geolocation error:", err);
        alert("Unable to get your location. Please allow location access.");
        setLoading(false);
      }
    );
  }, [restaurants]);

  return { findNearest, loading };
}