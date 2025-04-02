import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import arrow_right from "../../../../assets/images/pages/home/selected-services-section/ArrowRight.svg";
import { Link } from "react-router-dom";
import styles from "./OffersWeek.module.scss";
import HomeServices from "../../../../pages/home/homeService/HomeService";

const OffersWeek = ({
  isControlBtnsVisible = false,
}: {
  isControlBtnsVisible?: boolean;
}) => {
  const [activeCenterIndex, setActiveCenterIndex] = useState<number>(0);
  const [offerWeek, setOfferWeek] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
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

  useEffect(() => {
    const fetchOfferWeek = async () => {
      try {
        const response = await HomeServices.getOfferWeek();

        if (response) {
          setOfferWeek(response.data);
        } else {
          setOfferWeek([]);
        }
      } catch (error) {
        console.error("Məhsul gəlmədi", error);
        setOfferWeek([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOfferWeek();
  }, []);
if(offerWeek.length>0){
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
              {loading ? (
                <p>Yüklənir...</p>
              ) : (
                <Swiper
                  ref={swiperRef}
                  loop={offerWeek.length > 3} 
                  watchSlidesProgress={true}
                  slidesPerView={3}
                  spaceBetween={24}
                  className={styles.heroSwiper}
                  onSlideChange={handleSlideChange}
                  onSwiper={handleSlideChange}
                  loopAdditionalSlides={offerWeek.length > 3 ? 3 : 0} 
                  breakpoints={{
                    0: { slidesPerView: 1.2 },
                    480: { slidesPerView: 1.2 },
                    576: { slidesPerView: 1.2 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 2.3 },
                    1280: { slidesPerView: 3.3 },
                  }}
                >
                  {offerWeek.map((offer: any, idx: number) => {
                    const isActive = idx === activeCenterIndex;
                    return (
                      <SwiperSlide
                        className={`${styles.heroSwiperSlide} ${
                          isActive ? styles.active_slide : ""
                        }`}
                        key={offer.id}
                      >
                        <Link to={`/productDetail/${offer.product.id}`}>
                          <div className={styles.card}>
                            <div className={styles.cardDate}>
                              {offer.product.date}
                            </div>
                            <div className={styles.img}>
                              <img
                                src={offer.product.cover_image}
                                alt={offer.product.name}
                              />
                            </div>
                              {/* {offer.product.discount_percentage && (
                            <div className={styles.cardDiscount}>
                                <p className={styles.discount}>
                                  {offer.product.discount_percentage}%
                                </p>
                            </div>
                              )} */}

                            <div className={styles.cardBottom}>
                              {offer.product.discount_price > 0 ? (
                                <>
                                  <p className={styles.cardBottomTitle}>
                                    {offer.product.price} AZN
                                  </p>

                                  <p className={styles.cardBottomText}>
                                    {offer.product.discount_price} azn
                                  </p>
                                </>
                              ) : (
                                <p className={styles.cardBottomText}>
                                  {offer.product.price} AZN
                                </p>
                              )}
                            </div>
                          </div>
                        </Link>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}else{
  return null;
}
};

export default OffersWeek;
