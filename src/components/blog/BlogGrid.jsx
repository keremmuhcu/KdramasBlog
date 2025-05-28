import BlogCard from './BlogCard';

const BlogGrid = ({ blogs }) => {
  if (!blogs || blogs.length === 0) {
    return null; // Veya farklı bir mesaj gösterilebilir, ama bu durum NoSearchResults ile yönetiliyor
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {blogs.map((blog, index) => (
        <BlogCard key={blog.slug} blog={blog} index={index} />
      ))}
    </div>
  );
};

export default BlogGrid;