// components/Map/ZoomControl.jsx
//This component provides custom zoom in and zoom out buttons for the Leaflet map. It uses the useMapEvents hook to access the map instance and calls the zoomIn and zoomOut methods when the respective buttons are clicked. T
import { useMapEvents } from "react-leaflet";

export default function ZoomControl() {
  const map = useMapEvents({});

  return (
    <div className="absolute bottom-6 right-6 z-1000">
      <div className="bg-white rounded-2xl shadow-lg p-1 pb-2 flex flex-col border border-gray-100 overflow-hidden">
        <button
          onClick={() => map.zoomIn()}
          className="w-11 h-11 flex items-center justify-center text-2xl text-gray-700 hover:bg-gray-100 active:bg-gray-200 transition"
        >
          +
        </button>
        <div className="h-px bg-gray-200 mx-2" />
        <button
          onClick={() => map.zoomOut()}
          className="w-11 h-11 flex items-center justify-center text-3xl text-gray-700 hover:bg-gray-100 active:bg-gray-200 transition"
        >
          −
        </button>
      </div>
    </div>
  );
}