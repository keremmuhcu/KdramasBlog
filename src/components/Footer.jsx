import { Link } from "react-router";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-tertiary mt-auto">
      <div className="py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-600">
            © {currentYear} •{" "}
            <a className="text-darky font-bold" href="/">
              kdramalarım
            </a>{" "}
            • Tüm hakları saklıdır.
          </p>

          {/* İsteğe bağlı: sosyal medya linkleri veya diğer linkler */}
          <Link
            to="/hakkimda"
            className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
          >
            Hakkımda
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
