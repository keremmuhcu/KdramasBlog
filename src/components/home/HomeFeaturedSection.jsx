import FeaturedPostCard from "./FeaturedPostCard";
// TrendingUp ikonunu burada kullanmayacağız, HomePage'de kalabilir veya kaldırılabilir.

// HomeFeaturedSection, tüm öne çıkan içerik kartlarını içeren bölümü render eder.
const HomeFeaturedSection = ({ items }) => {
  if (!items || items.length === 0) {
    return null; // Eğer öne çıkan içerik yoksa hiçbir şey render etme
  }

  return (
    <section className="bg-gray-50 rounded-2xl p-6 sm:p-8">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 lg:mb-8">
        Öne Çıkan İçerikler
      </h2>
      {/* "Tümünü Gör" linki HomePage'de kalabilir çünkü genel bir navigasyon öğesi */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <FeaturedPostCard key={`${item.pathPrefix}-${item.data.slug}`} item={item} />
        ))}
      </div>
    </section>
  );
};

export default HomeFeaturedSection;