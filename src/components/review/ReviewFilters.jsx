import { Search, X } from 'lucide-react';

const ReviewFilters = ({
  searchTerm,
  onSearchChange,
  sortBy,
  onSortChange,
  totalResults,
  onClearFilters,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="İnceleme ara..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl outline-none duration-200"
            />
            {searchTerm && (
              <button
                onClick={() => onSearchChange("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label="Aramayı temizle"
              >
                <X className="w-5" />
              </button>
            )}
          </div>
        </div>
        <div>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none bg-white"
            aria-label="İncelemeleri sırala"
          >
            <option value="newest">Eklenme (En Yeni)</option>
            <option value="oldest">Eklenme (En Eski)</option>
            <option value="title-az">Alfabetik (A-Z)</option>
            <option value="title-za">Alfabetik (Z-A)</option>
            <option value="releaseYear-desc">Çıkış Yılı (Yeni → Eski)</option>
            <option value="releaseYear-asc">Çıkış Yılı (Eski → Yeni)</option>
          </select>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <p className="text-sm text-gray-600">
          {totalResults > 0 ? (
            <>
              <span className="font-medium">{totalResults}</span> inceleme bulundu
              {searchTerm && (
                <span>
                  {" "}
                  "<span className="font-medium">{searchTerm}</span>" için
                </span>
              )}
            </>
          ) : (
            searchTerm ? "Aramanızla eşleşen inceleme bulunamadı." : "Hiç inceleme bulunamadı."
          )}
        </p>
        {(searchTerm || sortBy !== 'newest') && ( // Filtre varsa temizle butonu
          <button
            onClick={onClearFilters}
            className="text-sm text-black hover:text-darky font-medium transition-colors duration-200 flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            Filtreleri Temizle
          </button>
        )}
      </div>
    </div>
  );
};

export default ReviewFilters;