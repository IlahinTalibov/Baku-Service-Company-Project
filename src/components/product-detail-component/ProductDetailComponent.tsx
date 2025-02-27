import React, { useState } from "react";
import style from "../product-detail/productDetail.module.scss";
import arrow_right from "../../assets/images/product-detail/ArrowRight.svg";
import star_icon from "../../assets/images/product-detail/starIcon.svg";
import start_icon_fill from "../../assets/images/product-detail/starIconFill.svg";
import heart_icon from "../../assets/images/product-detail/heartIcon.svg";
import share_icon from "../../assets/images/product-detail/shareIcon.svg";
import basketIcon from "../../assets/images/header/icons/basket.svg";

import ProductImage from "../../assets/images/product-detail/productImg.png";
import ProductSmallImage from "../../assets/images/product-detail/productSmallImg.png";
import InfoAccordion from "./InfoAccordion";
import Comments from "./Comments";

const images = [
  ProductImage,
  ProductSmallImage,
  ProductSmallImage,
  ProductSmallImage,
];

export default function ProductDetailComponent() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleThumbnailClick = (index: number) => {
    setCurrentIndex(index);
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex: number) => (prevIndex + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex: number) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  return (
    <div className={style.product_detail}>
      <div className={style.image_section}>
        <div className={style.main_image}>
          <img src={images[currentIndex]} alt="Product" />

          <button className={style.heart_btn}>
            <img src={heart_icon} className={style.heart_icon} alt="heart" />
          </button>
        </div>

        <div className={style.thumbnail_images}>
          <button onClick={handlePrev} className={style.prev_button}>
            <img src={arrow_right} alt="arrow" />
          </button>
          <div className={style.thumbnails}>
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Thumbnail ${index + 1}`}
                className={`${style.thumbnail_image} ${
                  currentIndex === index ? style.active_img : ""
                }`}
                onClick={() => handleThumbnailClick(index)}
              />
            ))}
          </div>
          <button className={style.next_button} onClick={handleNext}>
            <img src={arrow_right} alt="order" />
          </button>
        </div>
      </div>

      <div className={style.details_section}>
        <div className={style.new_badge}>
          <span className={style.new_badge_text}>Yeni</span>
        </div>
        <h1>Buxarlı bişiricilər üçün təmizlik və qulluq dəsti</h1>
        <p className={style.product_code}>Məhsul kodu: 209138</p>
        <p className={style.description}>
          Bizim mehriban müştəri dəstəyi komandamız istenilən problemde kömək
          etməyə hazırdır! Kiçik və böyük məişət əşyalarıyla bağlı texniki
          dəstəyə ehtiyacınız varsa, bizə məlumat verməyiniz kifayətdir.
        </p>
        <div className={style.rating}>
          <img src={start_icon_fill} alt="start"/>
          <img src={start_icon_fill} alt="start"/>
          <img src={start_icon_fill} alt="start"/>
          <img src={start_icon_fill} alt="start"/>
          <img src={star_icon} alt="start"/>
          <button className={style.comment_btn} onClick={toggleModal}>
            <span>10 Rəy</span>
          </button>
        </div>

        <div className={style.colorOptions}>
          <h1>Rəng</h1>
          <div className={style.colors}>
            <div className={style.color_container}>
              <p>Qara</p>
              <button style={{ backgroundColor: "black" }}></button>
            </div>
            <div className={style.color_container}>
              <p>Ağ</p>
              <button className={style.white_btn}></button>
            </div>
            <div className={style.color_container}>
              <p>Qırmızı</p>
              <button style={{ backgroundColor: "red" }}></button>
            </div>
            <div className={style.color_container}>
              <p>Boz</p>
              <button style={{ backgroundColor: "gray" }}></button>
            </div>
            <div className={style.color_container}>
              <p>Göy</p>
              <button style={{ backgroundColor: "blue" }}></button>
            </div>
          </div>
        </div>

        <div className={style.price}>
          <span className={style.old_price}>20.48 azn</span>
          <span className={style.new_price}>6.48 azn</span>
        </div>

        <div className={style.actions}>
          <div className={style.actions_div}>
            <button className={style.order_button}>
              <span>Sifariş et</span>
            </button>
            <button className={style.add_to_cart_button}>
              <span>Səbətə əlavə et</span>
            </button>
          </div>

          <div className={style.actions_div}>
            <button className={style.heart_btn}>
              <img src={heart_icon} className={style.heart_icon} alt="heart" />
              <img
                src={basketIcon}
                className={style.basket_icon}
                alt="basket"
              />
            </button>

            <button className={style.share_btn}>
              <img src={share_icon} alt="share" />
            </button>
          </div>
        </div>

        <InfoAccordion />

        <Comments isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
      </div>
    </div>
  );
}
