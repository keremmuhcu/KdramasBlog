import { Search as SearchIcon } from "lucide-react";

const Search = ({ className = "", isMobile = false }) => {
  return (
    <div className={`border p-1 rounded-full flex items-center gap-2 ${className}`}>
      <SearchIcon size={16} />
      <input
        type="text"
        placeholder={isMobile ? "Ara..." : "dizi, film veya blog..."}
        className={`bg-transparent outline-none ${
          isMobile 
            ? "w-full text-sm" 
            : "w-32 md:w-48 lg:w-64 xl:w-72"
        }`}
      />
    </div>
  );
};

export default Search;