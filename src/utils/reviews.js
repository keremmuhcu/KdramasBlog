// utils/reviews.js
const reviewFiles = import.meta.glob("../content/reviews/*.mdx", { eager: true });

let reviews = [];

for (const path in reviewFiles) {
  const file = reviewFiles[path];
  if (file && typeof file === 'object' && 'data' in file && 'default' in file) {
    reviews.push({
      slug: file.data.slug, // slug'ı doğrudan data'dan alıyoruz
      data: file.data,      // MDX dosyasındaki 'data' export'u
      Content: file.default, // MDX içeriği (React bileşeni)
    });
  }
}

// Varsayılan olarak eklenme tarihine göre sıralama (en yeni önce)
reviews.sort((a, b) => new Date(b.data.date) - new Date(a.data.date));

export const getReviewBySlug = (slug) => {
  return reviews.find(review => review.slug === slug);
};

// Sayfalama, arama ve sıralama için inceleme listesi
export const getReviewsWithPagination = (page = 1, limit = 8, searchTerm = "", sortBy = "newest") => {
  let filtered = [...reviews]; // Orijinal array'i değiştirmemek için kopyasını alıyoruz

  // Arama filtresi (sadece başlıkta)
  if (searchTerm) {
    filtered = filtered.filter(review =>
      review.data.dramaTitle.toLowerCase().includes(searchTerm.toLowerCase())
      // İsterseniz diğer alanları da ekleyebilirsiniz:
      // || (review.data.type && review.data.type.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }

  // Sıralama
  filtered.sort((a, b) => {
    switch (sortBy) {
      case "newest": // Eklenme tarihi - en yeni
        return new Date(b.data.date) - new Date(a.data.date);
      case "oldest": // Eklenme tarihi - en eski
        return new Date(a.data.date) - new Date(b.data.date);
      case "title-az":
        return a.data.title.localeCompare(b.data.title, 'tr');
      case "title-za":
        return b.data.title.localeCompare(a.data.title, 'tr');
      case "releaseYear-desc": // Çıkış yılı - yeniden eskiye
        return (b.data.releaseYear || 0) - (a.data.releaseYear || 0);
      case "releaseYear-asc":  // Çıkış yılı - eskiden yeniye
        return (a.data.releaseYear || 0) - (b.data.releaseYear || 0);
      default:
        return 0;
    }
  });

  const totalReviews = filtered.length;
  const totalPages = Math.ceil(totalReviews / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedReviews = filtered.slice(startIndex, endIndex);

  return {
    reviews: paginatedReviews,
    totalReviews,
    totalPages,
    currentPage: page,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
};

export const getLatestReviews = (count = 5) => {
  return reviews.slice(0, count);
};

export {reviews}
