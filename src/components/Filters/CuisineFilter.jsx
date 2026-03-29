//This component renders UI of list of cuisine filter buttons based on the unique cuisines available from the restaurant data. 
export default function CuisineFilter({ cuisines, selectedCuisine, setSelectedCuisine }) {
  return (
    <div className="flex flex-wrap gap-3">
      {cuisines.map((cuisine) => (
        <button
          key={cuisine}
          onClick={() => setSelectedCuisine(cuisine)}
          className={`px-6 py-2 rounded-3xl text-sm font-medium transition-all ${
            selectedCuisine === cuisine
              ? "bg-emerald-700 text-white"
              : "bg-gray-100 hover:bg-emerald-100 border border-transparent cursor-pointer"
          }`}
        >
          {cuisine}
        </button>
      ))}
    </div>
  );
}