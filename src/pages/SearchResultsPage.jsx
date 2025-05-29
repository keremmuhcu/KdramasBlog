// src/pages/SearchResultsPage.jsx
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router"; // DÜZELTİLDİ: react-router-dom olmalı
import { searchAllContent } from "../utils/search";
import {
  getTypePath,
  getCategoryKey,
  categoryDisplayNames,
} from "../utils/helpers";

// Lucide ikonlarını import et
import { CalendarDays, Clock3, FileText, Star, ListChecks } from "lucide-react";

// Tek bir sonuç öğesini render etmek için bir alt bileşen
const ResultItem = ({ item }) => {
  const pathType = getTypePath(item.data.type);

  if (pathType === "unknown" || !item.slug) {
    console.error("Geçersiz öğe veya yol türü:", item);
    return (
      <article className="bg-secondary p-4 rounded-lg shadow text-red-400">
        Bu içerik ({item.data.title}) görüntülenemiyor (Tip: {item.data.type},
        Slug: {item.slug}).
      </article>
    );
  }

  // İçerik türüne göre ikon döndüren yardımcı fonksiyo

  return (
    <article className="bg-secondary p-4 sm:p-5 rounded-xl shadow-lg hover:shadow-accent/20 border border-transparent hover:border-accent/30 transition-all duration-300 ease-in-out group">
      <Link to={`/${pathType}/${item.slug}`} className="h-full flex flex-col">
        <h3 className="text-lg lg:text-xl font-semibold text-accent group-hover:text-accent-hover mb-2 transition-colors">
          {item.data.title}
        </h3>

        <div className="flex flex-wrap items-center text-xs sm:text-sm text-gray-400 gap-x-3 gap-y-1 mb-3">
          <div className="flex items-center" title="Yayın Tarihi">
            <CalendarDays
              size={16}
              className="mr-1.5 text-gray-400 flex-shrink-0"
            />
            <span>
              {new Date(item.data.date).toLocaleDateString("tr-TR", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
          {item.data.readTime && (
            <div className="flex items-center" title="Okuma Süresi">
              <Clock3
                size={16}
                className="mr-1.5 text-gray-400 flex-shrink-0"
              />
              <span>{item.data.readTime} dk</span>
            </div>
          )}
        </div>

        {item.data.description && (
          <p className="hidden sm:block  text-sm leading-relaxed  transition-colors flex-grow">
            {item.data.description.substring(0, 150)}
            {item.data.description.length > 150 ? "..." : ""}
          </p>
        )}

        {/* Kartın en altında "Devamını Oku" gibi bir ipucu eklenebilir */}
        <div className="mt-auto pt-3">
          <span className="text-xs text-accent group-hover:underline">
            Detayları gör →
          </span>
        </div>
      </Link>
    </article>
  );
};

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
      // Arama işlemi biraz zaman alıyormuş gibi göstermek için küçük bir gecikme (isteğe bağlı)
      // setTimeout(() => {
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
      // }, 300);
    } else {
      setGroupedResults({ blogs: [], reviews: [], lists: [] });
      setTotalResults(0);
      setLoading(false);
    }
  }, [query]);

  if (loading) {
    return <div className="text-center py-10 text-gray-300">Aranıyor...</div>; // Renk temanıza göre ayarlayın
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
          Arama Sonuçları: <span className="">"{query}"</span>{" "}
          {/* Renk temanıza göre ayarlayın */}
        </h1>
        <p className="text-gray-500 mb-8">
          {" "}
          {/* Renk temanıza göre ayarlayın */}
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
                      {" "}
                      {/* Renk temanıza göre ayarlayın */}
                      {displayName} ({items.length})
                    </h2>
                    {/* Sonuçları grid yapısında göstermek için */}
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
            {" "}
            {/* Renk temanıza göre ayarlayın */}
            Aradığınız "<span className="font-semibold ">{query}</span>" terimi
            ile eşleşen sonuç bulunamadı. {/* Renk temanıza göre ayarlayın */}
          </p>
        )}
      </div>
    </>
  );
};

export default SearchResultsPage;
