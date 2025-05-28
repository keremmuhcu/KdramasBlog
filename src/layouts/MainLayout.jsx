//layouts/MainLayout.jsx
import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-primary flex flex-col">
      {/* Container with responsive padding */}
      <div className="flex-1 flex flex-col px-4 sm:px-8 md:px-24 2xl:px-64 max-w-screen-2xl mx-auto w-full">
        
        {/* Header - sabit yükseklik */}
        <Header />
        
        {/* Main content area */}
        <main className="flex-1 py-1 lg:py-6">
          <Outlet />
        </main>
        
        {/* Footer - her zaman en altta */}
        <Footer />
      </div>
      
    </div>
  );
};

export default MainLayout;