import { useParams, Link, Navigate } from "react-router";
import MDXLayout from "../layouts/MDXLayout";
import { getListBySlug } from "../utils/lists";
import { formatDate } from "../utils/formatDate";

const SingleListPage = () => {
  const { slug } = useParams(); // URL'den slug parametresini alıyoruz
  const list = getListBySlug(slug);

  if (!list) {
    // Eğer slug'a uygun inceleme bulunamazsa, 404 sayfasına yönlendir veya
    // inceleme listesine geri dön
    // return <div>İnceleme bulunamadı!</div>;
    return <Navigate to="/list" replace />; // Review listesine yönlendir
  }

  const { Content, data } = list; // MDX bileşenini ve meta veriyi alıyoruz

  return (
      <div>
        <MDXLayout data={data}>
          <Content />
        </MDXLayout>
      </div>
  );
};

export default SingleListPage;
