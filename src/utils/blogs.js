const blogFiles = import.meta.glob("../content/blogs/*.mdx", { eager: true });

let blogs = [];

for (const path in blogFiles) {
  const file = blogFiles[path];
  if (file && typeof file === "object" && "data" in file && "default" in file) {
    blogs.push({
      slug: file.data.slug, // slug'ı doğrudan data'dan alıyoruz
      data: file.data, // MDX dosyasındaki 'data' export'u
      Content: file.default, // MDX içeriği (React bileşeni)
    });
  }
}

// Tarihe göre sıralama (en yeni önce)
blogs.sort((a, b) => new Date(b.data.date) - new Date(a.data.date));

export const getBlogBySlug = (slug) => {
  return blogs.find((blog) => blog.slug === slug);
};

// Sayfalama için blog listesi
export const getBlogsWithPagination = (
  page = 1,
  limit = 8,
  searchTerm = "",
  sortBy = "newest"
) => {
  let filtered = blogs;

  // Arama filtresi
  if (searchTerm) {
    filtered = filtered.filter(
      (blog) =>
        blog.data.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (blog.data.description &&
          blog.data.description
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

  const totalBlogs = filtered.length;
  const totalPages = Math.ceil(totalBlogs / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedBlogs = filtered.slice(startIndex, endIndex);

  return {
    blogs: paginatedBlogs,
    totalBlogs,
    totalPages,
    currentPage: page,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
};

export const getLatestBlogs = (count = 5) => {
  return blogs.slice(0, count);
};

export {blogs}