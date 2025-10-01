import React, { useEffect, useState } from "react";
import styles from "./HeroSection.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Link } from "react-router-dom";
import HomeHeroCard from "../../../../assets/images/pages/home/hero-section/homeheroCard.jpeg";
import HomeServices from "../../../../pages/home/homeService/HomeService";
import LoadingComponent from "../../../LodingComponent/LoadingComponent";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../../redux/store";

const HeroSection: React.FC = () => {
  const [cardData, setCardData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage?.code
  );

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await HomeServices.CampaignData();
        // dispatch(fetchBasketData());
        // dispatch(fetchFavorites());
        if (res.status && Array.isArray(res.data)) {
          setCardData(res.data);
        }
      } catch (error) {
        console.error(error, " data error");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [dispatch, selectedLanguage]);

  if (loading) {
    return (
      <div style={{ padding: 20 }}>
        <LoadingComponent
          baseColor="#e5e7eb"
          highlightColor="#f3f4f6"
          height={30}
          width={200}
        />
        <LoadingComponent count={2} />
      </div>
    );
  }
  return (
    <section id={styles.hero_section}>
      <div className="container">
        <Swiper
          className={styles.heroSwiper}
          rewind={true}
          loop
          navigation={true}
          modules={[Navigation, Autoplay]}
          slidesPerView={"auto"}
          spaceBetween={30}
          allowTouchMove={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            1200: {
              slidesPerView: 1.5,
            },
            1024: {
              slidesPerView: 1.3,
            },
            994: {
              slidesPerView: 1.1,
            },
            576: {
              slidesPerView: 1,
            },
            0: {
              slidesPerView: 1,
            },
          }}
        >
          {cardData.length > 0 ? (
            cardData.map((card, index) => (
              <SwiperSlide className={styles.heroSwiperSlide} key={index}>
                <Link to={`/campaigns/${card.id}`}>
                  <div className={styles.card}>
                    {/* <div className={styles.cardDate}>{card.start_date}</div> */}
                    <div className={styles.img}>
                      <img src={card.cover_image || HomeHeroCard} alt="hero" />
                    </div>
                    {card.discount > 0 ? (
                      <div className={styles.cardDiscount}>
                        <p className={styles.discount}>{card.discount}</p>
                      </div>
                    ) : null}
                    <div className={styles.cardBottom}>
                      <p className={styles.cardBottomTitle}>{card.name}</p>
                      {card.description && (
                        <p className={styles.cardBottomText}>
                          {card.description}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))
          ) : (
            <div className={styles.loading}>Yüklənir...</div>
          )}
        </Swiper>
      </div>
    </section>
  );
};

export default HeroSection;
