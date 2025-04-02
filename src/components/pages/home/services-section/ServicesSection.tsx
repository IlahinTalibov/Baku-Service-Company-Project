import { Swiper, SwiperSlide } from "swiper/react";
import { useEffect, useState } from "react";
import styles from "./ServicesSection.module.scss";
import "swiper/css";
import HomeServices from "../../../../pages/home/homeService/HomeService";

interface ServiceSlide {
  id: number;
  name: string;
  logo: string;
}

interface Partner {
  id: number;
  name: string;
  logo: string;
}

const ServicesSection = () => {
  const [activeIndexes, setActiveIndexes] = useState<number[]>([]);
  const [allPartners, setAllPartners] = useState<Partner[]>([]);

  const handleSlideChange = (swiper: any) => {
    const centerIndex = swiper.activeIndex;
    const newActiveIndexes = [
      centerIndex + 1,
      centerIndex + 2,
      centerIndex + 3,
    ].filter((idx) => idx < allPartners.length);
    setActiveIndexes(newActiveIndexes);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await HomeServices.AllPartners();
        setAllPartners(res.partners);
      } catch (error) {
        console.log(error, " data error");
      }
    };

    fetchData();
  }, []);

  return (
    <section id={styles.services_section}>
      <div className={styles.services_section}>
        <div className="container">
          <div className={styles.section_head}>
            <h1 className={styles.title}>Rəsmi servis mərkəzi</h1>
          </div>
        </div>
        <div className={styles.services_slider}>
          <div className="container">
            <Swiper
              watchSlidesProgress={true}
              slidesPerView={6}
              loop={allPartners.length > 3} 
              loopAdditionalSlides={allPartners.length > 3 ? 3 : 0} 
              className={styles.mySwiper}
              onSlideChange={handleSlideChange}
              onSwiper={handleSlideChange}
              breakpoints={{
                0: { slidesPerView: 2 },
                576: { slidesPerView: 3 },
                768: { slidesPerView: 4 },
                1024: { slidesPerView: 6 },
                1280: { slidesPerView: 6 },
              }}
            >
              {allPartners.map((slide: ServiceSlide, idx: number) => {
                const isActive = activeIndexes.includes(idx);
                return (
                  <SwiperSlide
                    key={`service-${slide.id}`}
                    className={isActive ? styles.active_slide : styles.slide}
                  >
                    <img src={slide.logo} alt="service" />
                  </SwiperSlide>
                );
              })}

              {allPartners.map((partner: Partner) => (
                <SwiperSlide
                  key={`partner-${partner.id}`}
                  className={styles.slide}
                >
                  <img src={partner.logo} alt={partner.name} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
