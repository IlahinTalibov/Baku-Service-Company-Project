import HeroSection from "../../components/pages/home/hero-section/HeroSection";
import SelectedServicesSection from "../../components/pages/home/selected-services-section/SelectedServicesSection";
import ServicesSection from "../../components/pages/home/services-section/ServicesSection";
import ContactSection from "../../components/shared/Contact/ContactSection";
import OffersWeek from "../../components/pages/home/offers-of-the-week/OffersWeek";
import ProductSection from "../../components/pages/home/product-section/ProductSection";
// import FactsCounterSection from "../../components/facts-counter-section/FactsCounterSection";
import LiveSupportComponent from "../../components/live-support/LiveSupportComponent";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <SelectedServicesSection />
      <OffersWeek />
      <ProductSection />
      {/* <FactsCounterSection /> */}
      <ContactSection />
      <ServicesSection />
      <LiveSupportComponent />
    </div>
  );
};

export default Home;
