import React from "react";
import styles from "./HeroSection.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Link } from "react-router-dom";
import HomeHeroCard from "../../../../assets/images/pages/home/hero-section/homeheroCard.jpeg";

const HeroSection: React.FC = () => {
  const cardData = [
    {
      id: 1,
      date: "21.11.2024",
      discount: "-70%",
      title: "Kampaniyadan yararlanın",
      text: "20-30 Noyabr fürsətləri",
      image: HomeHeroCard,
    },
    {
      id: 2,
      date: "21.11.2024",
      discount: "-70%",
      title: "Kampaniyadan yararlanın",
      text: "20-30 Noyabr fürsətləri",
      image: HomeHeroCard,
    },
    {
      id: 3,
      date: "21.11.2024",
      discount: "-70%",
      title: "Kampaniyadan yararlanın",
      text: "20-30 Noyabr fürsətləri",
      image: HomeHeroCard,
    },
    {
      id: 4,
      date: "21.11.2024",
      discount: "-70%",
      title: "Kampaniyadan yararlanın",
      text: "20-30 Noyabr fürsətləri",
      image: HomeHeroCard,
    },
    {
      id: 5,
      date: "21.11.2024",
      discount: "-70%",
      title: "Kampaniyadan yararlanın",
      text: "20-30 Noyabr fürsətləri",
      image: HomeHeroCard,
    },
    {
      id: 6,
      date: "21.11.2024",
      discount: "-70%",
      title: "Kampaniyadan yararlanın",
      text: "20-30 Noyabr fürsətləri",
      image: HomeHeroCard,
    },
  ];

  return (
    <section id={styles.hero_section}>
      <div className="container">
        <Swiper
          className={styles.heroSwiper}
          rewind={true}
          navigation={true}
          modules={[Navigation]}
          slidesPerView={"auto"}
          spaceBetween={30}
          allowTouchMove={true}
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
          {cardData.map((card, index) => (
            <SwiperSlide className={styles.heroSwiperSlide} key={index}>
              <Link to="/campaigns">
                <div className={styles.card}>
                  <div className={styles.cardDate}>{card.date}</div>
                  <div className={styles.img}>
                    <img src={card.image} alt="hero" />
                  </div>
                  <div className={styles.cardDiscount}>
                    <p className={styles.discount}>{card.discount}</p>
                  </div>
                  <div className={styles.cardBottom}>
                    <p className={styles.cardBottomTitle}>{card.title}</p>
                    <p className={styles.cardBottomText}>{card.text}</p>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default HeroSection;
