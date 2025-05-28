import { useParams, Link, Navigate } from "react-router";
import MDXLayout from "../layouts/MDXLayout";
import { getBlogBySlug } from "../utils/blogs";

const SingleBlogPage = () => {
  const { slug } = useParams(); // URL'den slug parametresini alıyoruz
  const blog = getBlogBySlug(slug);

  if (!blog) {
    // Eğer slug'a uygun inceleme bulunamazsa, 404 sayfasına yönlendir veya
    // inceleme listesine geri dön
    // return <div>İnceleme bulunamadı!</div>;
    return <Navigate to="/blog" replace />; // Review listesine yönlendir
  }

  const { Content, data } = blog; // MDX bileşenini ve meta veriyi alıyoruz

  return (
      <MDXLayout data={data}>
        <Content />
      </MDXLayout>
  );
};

export default SingleBlogPage;
