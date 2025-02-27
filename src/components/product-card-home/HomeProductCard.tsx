import React from "react";
import Button from "../shared/Button/MainButton";
import styles from "./HomeProductCard.module.scss";
import HeartIcon from "../../assets/images/product-section/icon/heart.svg";
import BasketIcon from "../../assets/images/product-section/icon/ShoppingCart.svg";
import { Link } from "react-router-dom";

interface HomeProductCardProps {
  image: string;
  title: string;
  price: string;
  oldPrice: string;
  discount: string;
  buttonText: string;
  onButtonClick: () => void;
  customStyle?: React.CSSProperties;
  discountPosition?: string;
}

const HomeProductCard: React.FC<HomeProductCardProps> = ({
  image,
  title,
  price,
  oldPrice,
  discount,
  buttonText,
  onButtonClick,
  customStyle,
  discountPosition,
}) => {
  return (
    <Link
      to={"/productDetail"}
      className={styles.homeProductCard}
      style={customStyle}
    >
      <div>
        <div className={styles.homeProductCardImgContainer}>
          <img
            src={image}
            alt="Home Hero"
            className={styles.homeProductCardImg}
          />
          {discountPosition !== "top" && (
            <div className={styles.productCardHeaderDiscount}>{discount}</div>
          )}
          <div className={styles.homeProductCardImgIcon}>
            <img src={HeartIcon} alt="Heart Icon" />
          </div>
        </div>

        <div className={styles.cardContent}>
          <p className={styles.newAndOldText}>Yeni</p>
          <h2 className={styles.productTitle}>{title}</h2>
          <div className={styles.priceContainer}>
            <p className={styles.oldPrice}>{oldPrice}</p>
            <p className={styles.price}>{price}</p>
          </div>
        </div>
      </div>
        <Button
          className={styles.homeProductCardBtn}
          text={buttonText}
          icon={<img src={BasketIcon} alt="Basket Icon" />}
          onClick={onButtonClick}
        />
    </Link>
  );
};

export default HomeProductCard;
