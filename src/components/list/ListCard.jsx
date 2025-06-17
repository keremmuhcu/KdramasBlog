// ListCard.jsx
import { Link } from "react-router"; // dom kullanmıyorum. bunu kullan!
import { formatDate } from "../../utils/formatDate";
import Image from "../Image";
("../../utils/formatDate");

const ListCard = ({ list, index }) => {
  list = list.data;

  return (
    <Link
      to={`/listeler/${list.slug}`}
      className="block group mb-6 transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-1  rounded-lg"
      aria-label={`Makaleyi oku: ${list.title}`}
    >
      <article className="flex flex-col sm:flex-row bg-secondary/70 rounded-lg shadow-lg overflow-hidden relative h-full">
        {/* Sol Taraf: Kapak Görseli */}
        <div className="w-full sm:w-1/3 md:w-48 lg:w-64 flex-shrink-0 h-48 sm:h-auto">
          <Image
            src={list.cover} // Eğer list.cover bir string ve hero bir import ise, burayı ona göre ayarlayın. Örn: src={list.cover === 'hero' ? heroImportedVariable : list.cover}
            alt={`Kapak görseli: ${list.title}`}
            className="w-full h-full object-cover" // object-cover resmi kırparak sığdırır
          />
        </div>

        {/* Sağ Taraf: İçerik */}
        <div className="px-5 pt-4 flex flex-col flex-grow justify-between">
          <div>
            <h2 className="text-xl lg:text-2xl font-bold text-gray-800 group-hover:text-darky transition-colors duration-300 mb-2">
              {list.title}
            </h2>
            <p className="text-gray-600 text-sm">{list.description}</p>
          </div>
          <p className="text-sm text-gray-500 mb-3">{formatDate(list.date)}</p>
        </div>

        {/* Sağ Üst: Okuma Süresi */}
        <div className="absolute top-3 right-1 sm:top-auto sm:bottom-1 lg:right-3 lg:bottom-3 bg-darky/75 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-md">
          {list.readTime} dk okuma
        </div>
      </article>
    </Link>
  );
};

export default ListCard;
