import React from "react";
import styles from "./Campaigns.module.scss";
import HomeCard from "../../home-card/HomeCard";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import swiperimg from "../../../assets/images/services-swipper/fixed-height.png";
import basketIcon from "../../../assets/images/product-section/icon/basket.svg";
import OffersWeek from "../home/offers-of-the-week/OffersWeek";

const data = [
  {
    id: 1,
    title: "Güzəştli xidmətlə bağlı yeniliklər",
    image: swiperimg,
  },
  {
    id: 1,
    title: "Güzəştli xidmətlə bağlı yeniliklər",
    image: swiperimg,
  },
  {
    id: 1,
    title: "Güzəştli xidmətlə bağlı yeniliklər",
    image: swiperimg,
  },
  {
    id: 1,
    title: "Güzəştli xidmətlə bağlı yeniliklər",
    image: swiperimg,
  },
  {
    id: 1,
    title: "Güzəştli xidmətlə bağlı yeniliklər",
    image: swiperimg,
  },
  {
    id: 1,
    title: "Güzəştli xidmətlə bağlı yeniliklər",
    image: swiperimg,
  },
];

export default function CampaignsComponent() {
  const renderItem = (item: any) => {
    return (
      <button className={styles.swiper_item_service}>
        <div className={styles.swiper_image}>
          <img src={item.image} alt={item.title} />
        </div>

        <p className={styles.item_text}>Yeni</p>

        <p className={styles.item_title}>
          Qabyuyanlar üçün təmizləyi maye yuyucu
        </p>

        <div className={styles.price_container}>
          <p className={styles.current_price}>40.00 azn</p>

          <span>60.00 azn</span>

          <div className={styles.percent}>-50%</div>
        </div>

        <button className={styles.order_btn}>
          <img src={basketIcon} />
          Səbətə əlavə et
        </button>
      </button>
    );
  };

  return (
    <section>
      <div className="container">
        <HomeCard
          customStyles={{
            homeCard: {
              padding: 24,
            },
            cardDiscount: {
              width: 100,
              height: 100,
              color: "#fff",
              fontSize: "32px",
              fontWeight: 600,
            },
            cardDate: {
              width: 137,
              height: 48,
              fontSize: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            },
            cardContentBottom: {
              width: "70%",
              marginTop: "150px",
            },
            cardBottomTitle: {
              color: "#000000",
              fontWeight: "600",
              fontSize: 32,
              letterSpacing: 0.25,
              marginBottom: 8,
            },
            cardBottomText: {
              color: "#000000",
              fontWeight: "500",
              fontSize: 24,
              letterSpacing: 0.25,
            },
          }}
          id={1}
          date={"21.11.2024"}
          discount={"-70%"}
          title={"Kampaniyadan yararlanın"}
          text={"20-30 Noyabr fürsətləri"}
        />
      </div>

      <OffersWeek isControlBtnsVisible={false} />

      <div className="container">
        <SwipperComponent
          data={data}
          title="Son baxdıqlarınız"
          renderItem={renderItem}
          slidesPerView={4}
        />
      </div>
    </section>
  );
}
