import { Swiper, SwiperSlide } from "swiper/react";
import { useState } from "react";
import styles from "./ServicesSection.module.scss";
import "swiper/css";
import services_slider from "../../../../constants/servicesSlider";

const ServicesSection = () => {
  const [activeIndexes, setActiveIndexes] = useState<number[]>([]);

  const handleSlideChange = (swiper: any) => {
    const centerIndex = swiper.activeIndex;
    const newActiveIndexes = [
      centerIndex + 1,
      centerIndex + 2,
      centerIndex + 3,
      centerIndex + 4,
    ].filter((idx) => idx < services_slider.length);
    setActiveIndexes(newActiveIndexes);
  };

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
              className={styles.mySwiper}
              onSlideChange={handleSlideChange}
              onSwiper={handleSlideChange}
              breakpoints={{
                0: {
                  slidesPerView: 2,
                },
                576: {
                  slidesPerView: 3,
                },
                768: {
                  slidesPerView: 4,
                },
                1024: {
                  slidesPerView: 6,
                },
                1280: {
                  slidesPerView: 6,
                },
              }}
            >
              {services_slider.map((slide: any, idx: number) => {
                const isActive = activeIndexes.includes(idx);
                return (
                  <SwiperSlide
                    className={isActive ? styles.active_slide : styles.slide}
                    key={idx}
                  >
                    <img src={slide.image} alt="service" />
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
