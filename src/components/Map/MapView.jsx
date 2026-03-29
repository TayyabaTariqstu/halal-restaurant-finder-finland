// components/Map/MapView.jsx
//This component renders the Leaflet map and places markers for each restaurant. It uses custom icons to differentiate between certified and non-certified halal restaurants. When a marker is clicked, it calls the onSelect function to update the selected restaurant in the parent component. 
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
import ZoomControl from "./ZoomControl";

const greenIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
  iconSize: [38, 38],
  iconAnchor: [19, 38],
});

const orangeIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/orange-dot.png",
  iconSize: [38, 38],
  iconAnchor: [19, 38],
});

export default function MapView({ restaurants, selectedRestaurant, onSelect }) {
  const center = selectedRestaurant 
    ? [parseFloat(selectedRestaurant.lat), parseFloat(selectedRestaurant.lng)] 
    : [60.17, 24.94];

  return (
    <MapContainer
      center={center}
      zoom={selectedRestaurant ? 14 : 7}
      style={{ height: "100%", width: "100%" }}
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {restaurants.map((restaurant, index) => {
        const isCertified = restaurant.halal_status?.toLowerCase().includes("certified");

        return (
          <Marker
            key={index}
            position={[parseFloat(restaurant.lat), parseFloat(restaurant.lng)]}
            icon={isCertified ? greenIcon : orangeIcon}
            eventHandlers={{
              click: () => onSelect(restaurant),
            }}
          />
        );
      })}

      <ZoomControl />
    </MapContainer>
  );
}