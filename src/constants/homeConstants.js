import blogsSvg from '../assets/workspace-svg.svg';
import reviewsSvg from '../assets/watching-svg.svg';
import listsSvg from '../assets/reviews-svg.svg';

import { getLatestBlogs } from '../utils/blogs';
import { getLatestReviews } from '../utils/reviews';
import { getLatestLists } from '../utils/lists';

export const CATEGORIES_CONFIG = [
  {
    key: 'blogs',
    title: 'Bloglar',
    description: 'K-drama dünyası hakkında derinlemesine yazılar, rehberler ve analizler',
    link: '/blog',
    image: blogsSvg,
    fetchFunction: getLatestBlogs,
    pathPrefix: '/blog',
    // color: "from-blue-400 to-blue-600", // Stil HomePage'de kalsın istenirse
  },
  {
    key: 'reviews',
    title: 'İncelemeler',
    description: 'En yeni K-dramaların detaylı incelemesi ve puanlaması',
    link: '/incelemeler',
    image: reviewsSvg,
    fetchFunction: getLatestReviews,
    pathPrefix: '/incelemeler',
    // color: "from-green-400 to-green-600",
  },
  {
    key: 'lists',
    title: 'Listeler',
    description: 'Farklı kategorilerde özenle hazırlanmış K-drama listeleri, önerileri',
    link: '/listeler',
    image: listsSvg,
    fetchFunction: getLatestLists,
    pathPrefix: '/listeler',
    // color: "from-purple-400 to-purple-600",
  },
];

// Bu değerler window boyutuna göre değiştiği için HomePage içinde kalması daha mantıklı olabilir
// veya bir hook ile yönetilebilir. Şimdilik HomePage içinde bırakıyorum.
// export const MAX_FEATURED_PER_CATEGORY_SMALL = 1;
// export const MAX_FEATURED_PER_CATEGORY_LARGE = 2;
// export const TOTAL_MAX_FEATURED_ITEMS_SMALL = 3;
// export const TOTAL_MAX_FEATURED_ITEMS_LARGE = 6;