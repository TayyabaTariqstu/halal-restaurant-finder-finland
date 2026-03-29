// src/utils/getRestaurantImage.js
// This utility function provides a way to get a restaurant image based on the restaurant's name. It checks for specific keywords in the restaurant's name and returns a corresponding image. If no keywords match, it returns a default image URL.
import image1 from "../assets/burger-meal.jpg";
import image2 from "../assets/chicken-biryani.jpg";

export const getRestaurantImage = (restaurant) => {
  if (!restaurant) {
    return "https://picsum.photos/id/1060/800/600";
  }

  const name = (restaurant.name || "").toLowerCase();

  if (name.includes("qazan")) {
    return image2;                    
  }

  if (name.includes("big bite") || name.includes("konala")) {
    return image1;                   
  }

  return "https://picsum.photos/id/1060/800/600"; // default
};