// components/Filters/SearchFilter.jsx
//This component renders a search input field with a search icon.  When the user types in the input field, it calls the setSearch function to update the search state in the parent component.
import { Search } from "lucide-react";  

export default function SearchFilter({ search, setSearch, placeholder = "Search restaurants or city..." }) {
  return (
    <div className="relative w-80">
      <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400">
        <Search size={18} />
      </div>
      <input
        type="text"
        placeholder={placeholder}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-gray-100 border border-transparent focus:border-emerald-300 rounded-3xl py-3 pl-12 pr-5 text-sm focus:outline-none"
      />
    </div>
  );
}