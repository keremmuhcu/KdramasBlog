import { useParams, Link, Navigate } from "react-router";
import { getReviewBySlug } from "../utils/reviews"; // Yardımcı fonksiyonumuzu import ediyoruz
import { MDXProvider } from "@mdx-js/react"; // MDX içeriğini sarmalamak için
import MDXLayout from "../layouts/MDXLayout";

// MDX içindeki HTML elemanlarına özel stiller veya bileşenler atamak isterseniz:
/*const mdxComponents = {
  h1: props => <h1 className="text-3xl font-bold my-4" {...props} />,
  h2: props => <h2 className="text-2xl font-semibold my-3" {...props} />,
  p: props => <p className="my-2 leading-relaxed" {...props} />,
  a: props => <a className="text-blue-600 hover:underline" {...props} />,
  img: props => <img className="my-4 rounded-md shadow-md" {...props} />,
  // ... diğer elemanlar
};
*/
const SingleReviewPage = () => {
  const { slug } = useParams(); // URL'den slug parametresini alıyoruz
  const review = getReviewBySlug(slug);

  if (!review) {
    // Eğer slug'a uygun inceleme bulunamazsa, 404 sayfasına yönlendir veya
    // inceleme listesine geri dön
    // return <div>İnceleme bulunamadı!</div>;
    return <Navigate to="/review" replace />; // Review listesine yönlendir
  }

  const { Content, data } = review; // MDX bileşenini ve meta veriyi alıyoruz

  return (
    <MDXLayout data={data}>
      <Content />
    </MDXLayout>
  );
};

export default SingleReviewPage;
