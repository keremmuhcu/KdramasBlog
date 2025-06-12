// src/utils/helpers.js

export const getTypePath = (typeString) => {
  if (!typeString) return 'unknown';
  const normalizedType = typeString.toLowerCase()
    .replace(/ı/g, 'i')
    .replace(/i̇/g, 'i');

  if (normalizedType === 'blog') return 'blog';
  if (normalizedType === 'inceleme') return 'incelemeler';
  if (normalizedType === 'liste') return 'listeler';
  
  console.warn("Unknown type for path generation:", typeString, "Normalized:", normalizedType);
  return 'unknown';
};

// YENİ: Kategori gösterim adları
export const categoryDisplayNames = {
  Blog: "Blog Yazıları",
  İnceleme: "Dizi İncelemeleri",
  Liste: "Listeler",
};

// YENİ: MDX'teki 'type' alanını gruplama için kullanılacak bir anahtara dönüştürür
export const getCategoryKey = (typeString) => {
  if (!typeString) return null; // Veya 'unknown' gibi bir fallback
  const normalizedType = typeString.toLowerCase()
    .replace(/ı/g, 'i')
    .replace(/i̇/g, 'i');

  if (normalizedType === 'blog') return 'blogs';
  if (normalizedType === 'inceleme') return 'reviews';
  if (normalizedType === 'liste') return 'lists';
  return null; // Eşleşmeyen türler için
};