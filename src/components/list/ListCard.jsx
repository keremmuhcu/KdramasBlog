// ListCard.jsx
import { Link } from "react-router"; // React Router kullandığınızı varsayıyorum
import { formatDate } from "../../utils/formatDate";
("../../utils/formatDate");

// Eğer hero bir import ise:
// import heroPlaceholder from './path/to/your/hero-image.jpg';

const ListCard = ({ list, index }) => {
  // Tarihi daha okunabilir bir formata çevirelim

  // list.cover'ın geçerli bir URL veya import edilmiş bir resim olduğunu varsayıyoruz.
  // Eğer list.cover sadece 'hero' string'i ise ve hero'yu import ettiyseniz,
  // src={heroPlaceholder} gibi bir kullanım gerekebilir.
  // Verilen data yapısında list.cover = hero olduğu için, hero'nun bir değişken olduğunu varsayıyorum.
  // Bu örnekte list.cover'ı doğrudan kullanacağım, bunun bir resim URL'si olduğunu düşünerek.

  list = list.data;

  return (
    <Link
      to={`/list/${list.slug}`}
      className="block group mb-6 transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-1  rounded-lg"
      aria-label={`Makaleyi oku: ${list.title}`}
    >
      <article className="flex flex-col sm:flex-row bg-secondary/70 rounded-lg shadow-lg overflow-hidden relative h-full">
        {/* Sol Taraf: Kapak Görseli */}
        <div className="w-full sm:w-1/3 md:w-48 lg:w-64 flex-shrink-0 h-48 sm:h-auto">
          <img
            src={list.cover} // Eğer list.cover bir string ve hero bir import ise, burayı ona göre ayarlayın. Örn: src={list.cover === 'hero' ? heroImportedVariable : list.cover}
            alt={`Kapak görseli: ${list.title}`}
            className="w-full h-full object-cover" // object-cover resmi kırparak sığdırır
          />
        </div>

        {/* Sağ Taraf: İçerik */}
        <div className="p-5 flex flex-col flex-grow justify-between">
          <div>
            <h2 className="text-xl lg:text-2xl font-bold text-gray-800 group-hover:text-darky transition-colors duration-300 mb-2">
              {list.title}
            </h2>
            <p className="text-sm text-gray-500 mb-3">
              {formatDate(list.date)}
            </p>
          </div>
          {/* İsteğe bağlı: Eğer bir özet metin varsa buraya eklenebilir */}
          {/* <p className="text-gray-700 text-sm mb-4 hidden md:block">
            Kısa bir açıklama metni buraya gelebilir...
          </p> */}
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
