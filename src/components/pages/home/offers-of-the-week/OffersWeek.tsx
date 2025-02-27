import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import arrow_right from "../../../../assets/images/pages/home/selected-services-section/ArrowRight.svg";
import { Link } from "react-router-dom";
import HomeHeroCard from "../../../../assets/images/pages/home/hero-section/homeheroCard.jpeg";
import styles from "./OffersWeek.module.scss";
const OffersWeek = ({
  isControlBtnsVisible = false,
}: {
  isControlBtnsVisible?: boolean;
}) => {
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
  const cardData = [
    {
      id: 1,
      date: "21.11.2024",
      discount: "-50%",
      title: "500.00 AZN",
      text: "250.00 AZN",
      image: HomeHeroCard,
    },
    {
      id: 2,
      date: "21.11.2024",
      discount: "-70%",
      title: "500.00 AZN",
      text: "250.00 AZN",
      image: HomeHeroCard,
    },
    {
      id: 3,
      date: "21.11.2024",
      discount: "-50%",
      title: "500.00 AZN",
      text: "250.00 AZN",
      image: HomeHeroCard,
    },
    {
      id: 4,
      date: "21.11.2024",
      discount: "-70%",
      title: "500.00 AZN",
      text: "250.00 AZN",
      image: HomeHeroCard,
    },
    {
      id: 5,
      date: "21.11.2024",
      discount: "-70%",
      title: "500.00 AZN",
      text: "250.00 AZN",
      image: HomeHeroCard,
    },
    {
      id: 6,
      date: "21.11.2024",
      discount: "-70%",
      title: "500.00 AZN",
      text: "250.00 AZN",
      image: HomeHeroCard,
    },
  ];
  return (
    <section id={styles.offers_week_section}>
      <div className="container">
        <div className={styles.offers_week_section}>
          <div className={styles.offers_week_slider}>
            <div>
              <div className={styles.section_head}>
                <h1 className={styles.title}>Həftənin təklifləri</h1>
                {!isControlBtnsVisible && (
                  <div className={styles.next_prev_buttons}>
                    <div onClick={backToPrevSlide} className={styles.prev_btn}>
                      <img src={arrow_right} alt="" />
                    </div>
                    <div onClick={goToNextSlide} className={styles.next_btn}>
                      <img src={arrow_right} alt="" />
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className={styles.slider}>
              <Swiper
                ref={swiperRef}
                loop
                watchSlidesProgress={true}
                slidesPerView={3}
                spaceBetween={24}
                className={styles.heroSwiper}
                onSlideChange={handleSlideChange}
                onSwiper={handleSlideChange}
                breakpoints={{
                  0: {
                    slidesPerView: 1.2,
                  },
                  480: {
                    slidesPerView: 1.2,
                  },
                  576: {
                    slidesPerView: 1.2,
                  },
                  768: {
                    slidesPerView: 2,
                  },
                  1024: {
                    slidesPerView: 2.3,
                  },
                  1280: {
                    slidesPerView: 3.3,
                  },
                }}
              >
                {cardData.map((card: any, idx: number) => {
                  const isActive = idx === activeCenterIndex;
                  return (
                    <SwiperSlide
                      className={`${styles.heroSwiperSlide} ${
                        isActive ? styles.active_slide : ""
                      }`}
                      key={idx}
                    >
                      <Link to="/productDetail">
                        <div className={styles.card}>
                          <div className={styles.cardDate}>{card.date}</div>
                          <div className={styles.img}>
                            <img src={card.image} alt="hero" />
                          </div>
                          <div className={styles.cardDiscount}>
                            <p className={styles.discount}>{card.discount}</p>
                          </div>
                          <div className={styles.cardBottom}>
                            <p className={styles.cardBottomTitle}>
                              {card.title}
                            </p>
                            <p className={styles.cardBottomText}>{card.text}</p>
                          </div>
                        </div>
                      </Link>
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

export default OffersWeek;
