import { useState } from "react";
import { useNavigate } from "react-router";
import { Search as SearchIcon } from "lucide-react";

const Search = ({ className = "", isMobile = false , closeMenu}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault(); // Formun sayfa yenilemesini engelle
    if (searchTerm.trim()) {
      closeMenu(true)
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className={`border border-gray-600 p-1 rounded-full flex items-center gap-2 ${className}`}>
      <SearchIcon size={16} className="text-gray-400 flex-shrink-0 ml-2" />
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder={isMobile ? "Ara..." : "blog, dizi veya liste ara..."}
        className={`bg-transparent outline-none w-full text-sm  ${
          isMobile 
            ? "py-1" 
            : "py-1 w-32 md:w-48 lg:w-64 xl:w-72" // Genişliği koru
        }`}
      />
      {/* Kullanıcı Enter'a bastığında form submit olacağı için görünür bir butona gerek yok.
          İsterseniz SearchIcon'u bir butona çevirebilirsiniz. */}
    </form>
  );
};

export default Search;