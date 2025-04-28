import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import styles from "./Vacancies.module.scss";

const images = [
  require("../../../assets/images/vacancies/vacancies1.png"),
  require("../../../assets/images/vacancies/vacancies2.png"),
  require("../../../assets/images/vacancies/vacancies3.png"),
  require("../../../assets/images/vacancies/vacancies4.png"),
  require("../../../assets/images/vacancies/vacancies5.png"),
  require("../../../assets/images/vacancies/vacancies6.png"),
];

export default function VacanciesSlide() {
  const [activeIndexes, setActiveIndexes] = useState<number[]>([]);

  const handleSlideChange = (swiper: any) => {
    const centerIndex = swiper.activeIndex;
    const newActiveIndexes = [
      centerIndex + 1,
      centerIndex + 2,
      centerIndex + 3,
    ].filter((idx) => idx < images.length);
    setActiveIndexes(newActiveIndexes);
  };

  return (
    <div>
      <Swiper
        watchSlidesProgress={true}
        slidesPerView={6}
        className={styles.swiper_vacancy}
        onSlideChange={handleSlideChange}
        onSwiper={handleSlideChange}
        breakpoints={{
          0: {
            slidesPerView: 1.5,
          },
        }}
      >
        {images.map((image: any, idx: number) => {
          const isActive = activeIndexes.includes(idx);
          return (
            <SwiperSlide
              // className={isActive ? styles.active_slide : styles.slide}
              key={idx}
            >
              <img src={image} alt="service" />
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}
