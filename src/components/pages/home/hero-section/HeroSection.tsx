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
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../../redux/store";
import { fetchBasketData } from "../../../../redux/Slices/BasketSlice";
import { fetchFavorites } from "../../../../redux/Slices/FavoriteSlice";

const HeroSection: React.FC = () => {
  const [cardData, setCardData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await HomeServices.CampaignData();
        dispatch(fetchBasketData());
        dispatch(fetchFavorites());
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
  }, [dispatch]);
  if (loading) {
    return <LoadingComponent bgColor={"#fff"} />;
  }
  return (
    <section id={styles.hero_section}>
      <div className="container">
        <Swiper
          className={styles.heroSwiper}
          rewind={true}
          // loop={cardData.length > 3}
          loopAdditionalSlides={
            cardData.length > 3 ? Math.min(cardData.length, 3) : 0
          }
          navigation={true}
          modules={[Navigation, Autoplay]}
          slidesPerView={"auto"}
          spaceBetween={30}
          allowTouchMove={true}
          // autoplay={{
          //   delay: 1500,
          //   disableOnInteraction: false,
          // }}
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
                    <div className={styles.cardDate}>{card.start_date}</div>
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
