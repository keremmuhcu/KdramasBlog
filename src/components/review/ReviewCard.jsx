import { Link } from "react-router";
import { Clock, Calendar, Star } from "lucide-react";
import { formatDate } from "../../utils/formatDate";
import Image from "../Image";

const ReviewCard = ({ review, index }) => {
  return (
    <Link
      to={`/incelemeler/${review.slug}`}
      className="group block bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      {/* Görsel Bölümü */}
      <div className="relative overflow-hidden">
        {review.data.polaroid && (
          <Image
            src={review.data.polaroid}
            alt={`${review.data.polaroid} Afişi`}
            className="w-full h-full sm:h-96 md:h-full object-fill group-hover:scale-110 transition-transform duration-300"
          />
        )}
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Yayın Yılı Badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
            {review.data.releaseYear}
          </span>
        </div>
        

        {/* Hover'da görünen okuma süresi */}
        {/* <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
            <Clock size={12} />
            {review.data.readTime} dk
          </div>
        </div> */}
      </div>

      {/* İçerik Bölümü */}
      <div className="p-4 justify-between">
        {/* Başlık */}
        <h3 className="font-bold text-sm text-gray-800 mb-2 group-hover:text-darky transition-colors duration-200 line-clamp-2">
          {review.data.title}
        </h3>
        
        {/* Meta Bilgiler */}
        <div className="flex md:flex-col justify-between gap-2 text-xs lg:flex-row text-gray-500">
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            <span>{formatDate(review.data.date, false)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} />
            <span>{review.data.readTime} dk okuma</span>
          </div>
        </div>

        {/* Alt Bilgi Çubuğu */}
        {/* <div className="border-t pt-3 flex items-center justify-between">
          <span className="text-xs text-gray-400 uppercase tracking-wide font-medium">
            {review.data.releaseYear} Yapımı
          </span>
          <div className="flex items-center gap-1 text-purple-600 group-hover:text-purple-700 transition-colors">
            <span className="text-sm font-medium">İnceleyi Oku</span>
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div> */}
      </div>
    </Link>
  );
};

export default ReviewCard;