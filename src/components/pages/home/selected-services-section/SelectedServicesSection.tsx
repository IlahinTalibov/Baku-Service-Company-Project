import { Swiper, SwiperSlide } from "swiper/react";
import styles from "./SelectedServicesSection.module.scss";
import { useRef, useState } from "react";
import selected_services_slider from "../../../../constants/selectedServicesSlider";
import arrow_right from "../../../../assets/images/pages/home/selected-services-section/ArrowRight.svg";

const SelectedServicesSection = () => {
  const [activeCenterIndex, setActiveCenterIndex] = useState<number>(0);
  const swiperRef = useRef<any>(null);

  const handleSlideChange = (swiper: any) => {
    const totalSlides = swiper.slides.length;
    const centerIndex =
      (swiper.realIndex + Math.floor(swiper.params.slidesPerView / 2)) %
      totalSlides;
    setActiveCenterIndex(centerIndex);
  };

  const goToNextSlide = () => {
    if (swiperRef.current) {
      swiperRef.current.swiper.slideNext();
    }
  };
  const backToPrevSlide = () => {
    if (swiperRef.current) {
      swiperRef.current.swiper.slidePrev();
    }
  };

  return (
    <section id={styles.selected_services_section}>
      <div className="container">
        <div className={styles.selected_services_section}>
          <div className={styles.section_head}>
            <h1 className={styles.title}>Seçilmiş xidmətlər</h1>
            <p className={styles.subtitle}>
              Bütün servis xidmətləri professional peşəkarlar tərəfindən qısa
              bir zamanda aparılır. Təmir zamanı tam orjinal ehtiyat
              hissələrindən istifadə olunur və görülən işlərə 6 aydan 12 ayadək
              zəmanət verilir.
            </p>
          </div>
          <div className={styles.selected_services_slider}>
            <div className={styles.next_prev_buttons}>
              <div onClick={backToPrevSlide} className={styles.prev_btn}>
                <img src={arrow_right} alt="" />
              </div>
              <div onClick={goToNextSlide} className={styles.next_btn}>
                <img src={arrow_right} alt="" />
              </div>
            </div>
            <div className={styles.slider}>
              <Swiper
                ref={swiperRef}
                loop
                watchSlidesProgress={true}
                slidesPerView={3}
                spaceBetween={24}
                className={styles.mySwiper}
                onSlideChange={handleSlideChange}
                onSwiper={handleSlideChange}
                breakpoints={{
                  0: {
                    slidesPerView: 1,
                  },
                  480: {
                    slidesPerView: 2,
                  },
                  768: {
                    slidesPerView: 2,
                  },
                  1024: {
                    slidesPerView: 3,
                  },
                  1280: {
                    slidesPerView: 3,
                  },
                }}
              >
                {selected_services_slider.map((slide: any, idx: number) => {
                  const isActive = idx === activeCenterIndex;
                  return (
                    <SwiperSlide
                      className={`${styles.slide} ${
                        isActive ? styles.active_slide : ""
                      }`}
                      key={idx}
                    >
                      <div className={styles.slide_card}>
                        <div className={styles.card_head}>
                          <h3 className={styles.card_title}>{slide.title}</h3>
                          <img src={slide.icon} alt="icon" />
                        </div>
                        <p className={styles.card_text}>{slide.content}</p>
                        <div className={styles.slide_change}>
                          <div
                            onClick={goToNextSlide}
                            className={styles.change_btn}
                          >
                            <img src={arrow_right} alt="" />
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SelectedServicesSection;
