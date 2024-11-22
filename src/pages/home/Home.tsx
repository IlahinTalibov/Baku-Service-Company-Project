import HeroSection from "../../components/pages/home/hero-section/HeroSection";
import SelectedServicesSection from "../../components/pages/home/selected-services-section/SelectedServicesSection";
import ServicesSection from "../../components/pages/home/services-section/ServicesSection";
import ContactSection from "../../components/shared/Contact/ContactSection";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <ServicesSection />
      <SelectedServicesSection />
      <ContactSection />
    </div>
  );
};

export default Home;
