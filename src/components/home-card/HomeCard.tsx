import React from "react";
import styles from "../home-card/HomeCard.module.scss";

interface HomeCardProps {
  id: number;
  date: string | undefined;
  discount: string | undefined;
  title: string | undefined;
  text: string | undefined;
  HomeHeroCard: string | undefined;
  customStyles?: {
    homeCard?: React.CSSProperties;
    homeCardImg?: React.CSSProperties;
    cardContent?: React.CSSProperties;
    cardContentHeader?: React.CSSProperties;
    cardDate?: React.CSSProperties;
    cardDiscount?: React.CSSProperties;
    cardContentBottom?: React.CSSProperties;
    cardBottomTitle?: React.CSSProperties;
    cardBottomText?: React.CSSProperties;
  };
}

const HomeCard: React.FC<HomeCardProps> = ({
  id,
  date,
  discount,
  title,
  text,
  customStyles = {},
  HomeHeroCard,
}) => {
  return (
    <div key={id} className={styles.homeCard} style={customStyles.homeCard}>
      <img
        className={styles.homeCardImg}
        src={HomeHeroCard || "fallback-image-path.jpg"}
        alt="Home Hero"
        style={customStyles.homeCardImg}
      />
      <div className={styles.cardContent} style={customStyles.cardContent}>
        <div
          className={styles.cardContentHeader}
          style={customStyles.cardContentHeader}
        >
          <div className={styles.cardDateContainer}>
            <p className={styles.cardDate} style={customStyles.cardDate}>
              {date}
            </p>
          </div>
          {discount ? (
            <p
              className={styles.cardDiscount}
              style={customStyles.cardDiscount}
            >
              {discount}%
            </p>
          ) : null}
        </div>
        <div
          className={styles.cardContentBottom}
          style={customStyles.cardContentBottom}
        >
          <p
            className={styles.cardBottomTitle}
            style={customStyles.cardBottomTitle}
          >
            {title}
          </p>
          <p
            className={styles.cardBottomText}
            style={customStyles.cardBottomText}
          >
            {text}
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomeCard;
