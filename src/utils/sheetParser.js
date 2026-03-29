// utils/sheetParser.js
//This utility function uses the Papa Parse library to convert CSV text from the Google Sheet into an array of restaurant objects. 
import Papa from 'papaparse';

export function sheetParser(csvText) {
  const result = Papa.parse(csvText, {
    header: true,           // First row becomes object keys (name, address, city, etc.)
    skipEmptyLines: true,   // Ignore completely empty rows
    trimHeaders: true,      // Remove extra spaces from header names
    transformHeader: (header) => header.trim().toLowerCase().replace(/\s+/g, '_'), // normalize   // Keep everything as string (safer for addresses, urls, etc.)
  });

  // log any parsing issues
  if (result.errors && result.errors.length > 0) {
    console.warn("Papa Parse warnings:", result.errors);
  }

  return result.data;   // Returns array of objects
}