const listFiles = import.meta.glob("../content/lists/*.mdx", { eager: true });

let lists = [];

for (const path in listFiles) {
  const file = listFiles[path];
  if (file && typeof file === "object" && "data" in file && "default" in file) {
    lists.push({
      slug: file.data.slug, // slug'ı doğrudan data'dan alıyoruz
      data: file.data, // MDX dosyasındaki 'data' export'u
      Content: file.default, // MDX içeriği (React bileşeni)
    });
  }
}

// Tarihe göre sıralama (en yeni önce)
lists.sort((a, b) => new Date(b.data.date) - new Date(a.data.date));

export const getListBySlug = (slug) => {
  return lists.find((list) => list.slug === slug);
};

// Sayfalama için liste listesi
export const getListsWithPagination = (
  page = 1,
  limit = 8,
  searchTerm = "",
  sortBy = "newest"
) => {
  let filtered = lists;

  // Arama filtresi
  if (searchTerm) {
    filtered = filtered.filter(
      (list) =>
        list.data.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (list.data.description &&
          list.data.description
            .toLowerCase()
            .includes(searchTerm.toLowerCase()))
    );
  }

  // Sıralama
  filtered.sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return new Date(b.data.date) - new Date(a.data.date);
      case "oldest":
        return new Date(a.data.date) - new Date(b.data.date);
      case "title-az":
        return a.data.title.localeCompare(b.data.title, "tr");
      case "title-za":
        return b.data.title.localeCompare(a.data.title, "tr");
      case "reading-time-asc":
        return a.data.readTime - b.data.readTime;
      case "reading-time-desc":
        return b.data.readTime - a.data.readTime;
      default:
        return 0;
    }
  });

  const totalLists = filtered.length;
  const totalPages = Math.ceil(totalLists / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedLists = filtered.slice(startIndex, endIndex);

  return {
    lists: paginatedLists,
    totalLists: totalLists,
    totalPages,
    currentPage: page,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
};

export const getLatestLists = (count = 5) => {
  return lists.slice(0, count);
};

export {lists}

