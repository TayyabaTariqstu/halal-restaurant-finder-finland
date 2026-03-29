
# Halal Food Finder

A modern React-based application designed to help users discover halal-certified restaurants and food establishments in their area using an interactive map and real-time data.

## Features

- 🗺️ Interactive map using Leaflet
- 📍 Dynamic restaurant markers with color coding
- 🔍 Search restaurants by name
- 🍴 Filter restaurants by cuisine
- 📍 "Near Me" feature using browser geolocation
- 🏷️ Halal status badges (Certified / Friendly)
- 📱 Clean and responsive UI with Tailwind CSS


## 🧠 Tech Stack
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS (v4)
- **Map**: React Leaflet
- **Data Source**: Google Sheets (CSV)
- **Utilities**: PapaParse, Geolib

## 📊 Data Source

Restaurant data is fetched from a public Google Sheet (CSV format):

**Columns included:**
- Name
- Address
- City
- Latitude
- Longitude
- Cuisine
- Halal Status
- Phone
- Website
- Hours

Data is parsed and transformed into usable JavaScript objects using PapaParse

## ⚙️ How to Run Locally
1️⃣ Clone the repository
git clone https://github.com/YOUR_USERNAME/halal-restaurant-finder-finland.git
cd halal-restaurant-finder-finland

## 2️⃣ Install dependencies
npm install
 
## 3️⃣ Start development server
npm run dev

## 4️⃣ Open in browser
http://localhost:5173

## 🌐 Deployment (Railway)

This project is deployed using Railway.

## 🧪 Future Improvements
Improve mobile responsiveness
Include user accounts, add to favorite feature


