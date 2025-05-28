import { Search } from 'lucide-react';

const NoSearchResults = ({ onClearSearch, searchTerm, buttonText }) => (
  <div className="text-center py-12">
    <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center">
      <Search className="w-8 h-8 text-darky" />
    </div>
    <h3 className="text-lg font-medium text-gray-900 mb-2">
      {searchTerm} için sonuç bulunamadı
    </h3>
    <p className="text-gray-600 mb-4">
      Farklı arama terimleri deneyebilirsiniz
    </p>
    <button
      onClick={onClearSearch}
      className="inline-flex items-center px-4 py-2 bg-darky/95 text-white rounded-lg hover:bg-darky transition-colors duration-200 cursor-pointer"
    >
      {buttonText}
    </button>
  </div>
);

export default NoSearchResults;