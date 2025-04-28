import React, { useRef, useState } from "react";
import styles from "./swipperComponent.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import arrow_right from "../../../assets/images/product-detail/ArrowRight.svg";

interface SwipperComponentProps {
  title: string;
  data: any;
  renderItem: (item: any) => JSX.Element;
  slidesPerView?: number;
  id?: string;
}

export default function SwipperComponent({
  title,
  data,
  renderItem,
  slidesPerView,
}: SwipperComponentProps) {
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
    <div className={styles.swiper_container}>
      <div className={styles.swiper_header}>
        <h1 className={styles.title}>{title}</h1>

        <div className={styles.control_buttons}>
          <button
            onClick={backToPrevSlide}
            style={{
              transform: " rotate(180deg)",
            }}
          >
            <img src={arrow_right} />
          </button>

          <button onClick={goToNextSlide}>
            <img src={arrow_right} />
          </button>
        </div>
      </div>

      <div className={styles.slider}>
        <Swiper
          ref={swiperRef}
          loop
          watchSlidesProgress={true}
          slidesPerView={slidesPerView || 3}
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
              slidesPerView: slidesPerView || 3,
            },
          }}
        >
          {data.map((item: any, idx: number) => {
            const isActive = idx === activeCenterIndex;
            return (
              <SwiperSlide
                className={`${styles.slide} ${
                  isActive ? styles.active_slide : ""
                }`}
                key={idx}
              >
                {renderItem(item)}
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
}
