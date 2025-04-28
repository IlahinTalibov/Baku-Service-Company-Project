import React, { useEffect, useState } from "react";
import styles from "./Services.module.scss";
import basketIcon from "../../../assets/images/product-section/icon/basket.svg";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import HomeServices from "../../../pages/home/homeService/HomeService";
import { useNavigate } from "react-router-dom";

export default function StocksSwipper() {
  const navigate = useNavigate();
  const [allServicesData, setAllServicesData] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await HomeServices.allServices();

        setAllServicesData(res.data);
      } catch (error) {
        console.log(error, " data error");
      }
    };
    fetchData();
  }, []);

  const handleNavigateToRepairScreen = (serviceId: number) => {
    navigate(`/itemRepair/${serviceId}`);
  };

  const renderItem = (item: any) => {
    return (
      <button
        id={`service-item-${item.id}`}
        onClick={() => handleNavigateToRepairScreen(item.id)}
        className={styles.swiper_item_service}
      >
        <div className={styles.swiper_image}>
          <img src={item.cover_image} alt={item.title} />
          <div className={styles.percent}>-50%</div>
        </div>

        <p className={styles.item_text}>Yeni</p>

        <p className={styles.item_title}>{item.name}</p>

        <div className={styles.price_container}>
          <span>{item.price} azn</span>
          <p className={styles.current_price}>{item.discounted_price} azn</p>
        </div>

        <button className={styles.order_btn}>
          <img src={basketIcon} alt="Basket" />
          Sifariş et
        </button>
      </button>
    );
  };

  return (
    <SwipperComponent
      data={allServicesData}
      title="Paltaryuyan maşın üçün ehtiyyat hissələr"
      renderItem={renderItem}
      slidesPerView={4}
      id="services-swipper"
    />
  );
}
