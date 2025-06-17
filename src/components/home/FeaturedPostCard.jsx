import { Link } from "react-router"; // İstendiği gibi bırakıldı
import { Clock } from "lucide-react";
import Image from "../Image";

// FeaturedPostCard, tek bir öne çıkan içerik kartını render eder.
// Stiller doğrudan bu bileşende yer alıyor.
const FeaturedPostCard = ({ item }) => {
  return (
    <Link
      key={`${item.pathPrefix}-${item.data.slug}`} // Benzersiz key
      to={`${item.pathPrefix}/${item.data.slug}`}
      className="group"
    >
      <article className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
        <div className="relative h-40 overflow-hidden">
          <Image
            src={item.data.cover}
            alt={item.data.title}
            className="w-full h-full object-fill group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3">
            <span className="bg-darky/80 text-white px-3 py-1 rounded-full text-xs font-medium">
              {item.data.type}
            </span>
          </div>
        </div>
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="font-bold text-gray-800 mb-2 group-hover:text-darky transition-colors line-clamp-2">
            {item.data.title}
          </h3>
          {item.data.description && (
            <p className="text-gray-600 text-sm mb-3 line-clamp-3 flex-grow">
              {item.data.description}
            </p>
          )}
          <div className="flex items-center text-xs text-gray-500 mt-auto">
            <Clock size={12} className="mr-1" />
            {item.data.readTime} dk
          </div>
        </div>
      </article>
    </Link>
  );
};

export default FeaturedPostCard;