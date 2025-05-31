// src/pages/SearchResultsPage.jsx
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { searchAllContent } from "../utils/search";
import {
  getTypePath,
  getCategoryKey,
  categoryDisplayNames,
} from "../utils/helpers";
import ResultItem from "../components/searchResults/ResultItem";

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");
  const [groupedResults, setGroupedResults] = useState({
    blogs: [],
    reviews: [],
    lists: [],
  });
  const [loading, setLoading] = useState(true);
  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    if (query) {
      setLoading(true);
      const allResults = searchAllContent(query);

      const newGroupedResults = {
        blogs: [],
        reviews: [],
        lists: [],
      };
      let count = 0;

      allResults.forEach((item) => {
        const categoryKey = getCategoryKey(item.data.type);
        if (categoryKey && newGroupedResults[categoryKey]) {
          newGroupedResults[categoryKey].push(item);
          count++;
        } else {
          console.warn(
            "Bilinmeyen kategori türü veya eşleşmeyen anahtar:",
            item.data.type,
            "için",
            item.data.title
          );
        }
      });

      setGroupedResults(newGroupedResults);
      setTotalResults(count);
      setLoading(false);
    } else {
      setGroupedResults({ blogs: [], reviews: [], lists: [] });
      setTotalResults(0);
      setLoading(false);
    }
  }, [query]);

  if (loading) {
    return <div className="text-center py-10 text-gray-300">Aranıyor...</div>;
  }

  const categoryOrder = [
    { key: "blogs", displayNameKey: "Blog" },
    { key: "reviews", displayNameKey: "İnceleme" },
    { key: "lists", displayNameKey: "Liste" },
  ];

  return (
    <>
      <title>{`"${query}" için arama sonuçları - kdramalarım`}</title>
      <div className="py-8">
        <h1 className="text-3xl font-bold mb-2 text-accent">
          Arama Sonuçları: <span className="">"{query}"</span>
        </h1>
        <p className="text-gray-500 mb-8">
          Toplam {totalResults} sonuç bulundu.
        </p>

        {totalResults > 0 ? (
          <div className="space-y-10">
            {categoryOrder.map(({ key, displayNameKey }) => {
              const items = groupedResults[key];
              const displayName = categoryDisplayNames[displayNameKey];

              if (items && items.length > 0) {
                return (
                  <section key={key}>
                    <h2 className="text-2xl font-semibold  mb-6 pb-2 border-b border-gray-700">
                      {displayName} ({items.length})
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {items.map((item, index) => (
                        <ResultItem key={`${key}-${index}`} item={item} />
                      ))}
                    </div>
                  </section>
                );
              }
              return null;
            })}
          </div>
        ) : (
          <p className="text-lg">
            Aradığınız "<span className="font-semibold ">{query}</span>" terimi
            ile eşleşen sonuç bulunamadı.
          </p>
        )}
      </div>
    </>
  );
};

export default SearchResultsPage;