export const categoriesConfig = [
  {
    key: "blogs",
    title: "Bloglar",
    description:
      "K-drama dünyası hakkında derinlemesine yazılar, rehberler ve analizler",
    link: "/blog",
    image: blogsSvg,
    fetchFunction: getLatestBlogs, // Her kategori için veri çekme fonksiyonu
    pathPrefix: "/blog",
  },
  {
    key: "reviews",
    title: "İncelemeler",
    description: "En yeni K-dramaların detaylı incelemesi ve puanlaması",
    link: "/incelemeler",
    image: reviewsSvg,
    fetchFunction: getLatestReviews,
    pathPrefix: "/review",
  },
  {
    key: "lists",
    title: "Listeler",
    description: "Farklı kategorilerde özenle hazırlanmış K-drama listeleri",
    link: "/listeler",
    image: listsSvg,
    fetchFunction: getLatestLists,
    pathPrefix: "/listeler",
  },
];