// hooks/useRestaurants.js
//this hook is responsible for fetching and parsing restaurant data from the Google Sheet CSV link. It uses the sheetParser utility to convert the CSV text into a usable array of restaurant objects. 
import { useEffect, useState } from "react";
import { sheetParser } from "../utils/sheetParser";

export function useRestaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQZ5ewZpT_FcAuxKGMpe_MbX5oKwAvZyunvXDC6qvwAy_h5tlzVAVYAZK1Y7KvZ4S08XXZCLfp9Ssri/pub?output=csv";

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(CSV_URL);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const text = await response.text();

        const parsedData = sheetParser(text);

        console.log("Parsed restaurants:", parsedData); // for debugging

        setRestaurants(parsedData);
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to load restaurant data. Please check your internet or Google Sheet link.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return { restaurants, loading, error };
}