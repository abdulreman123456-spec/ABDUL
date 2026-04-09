import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import NewStockSection from "@/components/NewStockSection";
import BestSellersSection from "@/components/BestSellersSection";
import SaleBanner from "@/components/SaleBanner";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <Navbar />
      <HeroSection />
      <NewStockSection />
      <BestSellersSection />
      <SaleBanner />
      <Footer />
    </div>
  );
};

export default Index;
