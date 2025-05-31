// src/components/searchResults/ResultItem.jsx
import { Link } from "react-router";
import { CalendarDays, Clock3 } from "lucide-react";
import { getTypePath } from "../../utils/helpers";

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

        <div className="mt-auto pt-3">
          <span className="text-xs text-accent group-hover:underline">
            Detayları gör →
          </span>
        </div>
      </Link>
    </article>
  );
};

export default ResultItem;