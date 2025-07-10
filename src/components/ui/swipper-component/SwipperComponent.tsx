import { useRef } from "react";
import styles from "./swipperComponent.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import arrow_right from "../../../assets/images/product-detail/ArrowRight.svg";

interface SwipperComponentProps {
  title: string;
  data: any;
  renderItem: (item: any) => JSX.Element;
  slidesPerView?: number;
  id?: string;
  MiddlePerView?: number;
  SmallPerView?: number
}

export default function SwipperComponent({
  title,
  data,
  renderItem,
  slidesPerView,
  MiddlePerView,
  SmallPerView
}: SwipperComponentProps) {
  const swiperRef = useRef<any>(null);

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
            <img src={arrow_right} alt="" />
          </button>

          <button onClick={goToNextSlide}>
            <img src={arrow_right} alt="" />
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
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            480: {
              slidesPerView: SmallPerView ?? 1,
            },
            768: {
              slidesPerView: SmallPerView ?? 2,
            },
            1024: {
              slidesPerView: MiddlePerView || 3,
            },
            1280: {
              slidesPerView: slidesPerView || 3,
            },
          }}
        >
          {data.map((item: any, idx: number) => {
            return (
              <SwiperSlide className={`${styles.slide}`} key={idx}>
                {renderItem(item)}
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
}
