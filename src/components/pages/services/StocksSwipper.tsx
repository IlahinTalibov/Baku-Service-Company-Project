import React, { useEffect, useState } from "react";
import styles from "./Services.module.scss";
import basketIcon from "../../../assets/images/product-section/icon/basket.svg";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import HomeServices from "../../../pages/home/homeService/HomeService";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import LoadingComponent from "../../LodingComponent/LoadingComponent";

export default function StocksSwipper() {
  const [allServicesData, setAllServicesData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage?.code
  );
  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      try {
        const res = await HomeServices.allServices();
        setAllServicesData(res.data);
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [selectedLanguage]);
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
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
  const renderItem = (item: any) => {
    return (
      <a
        id={`service-item-${item.id}`}
        href={`itemRepair/${item.id}`}
        className={styles.swiper_item_service}
      >
        <div className={styles.swiper_image}>
          <img src={item.cover_image} alt={item.title} />
          <div
            className={
              item.discount_percentage ? styles.percent : styles.hidden
            }
          >
            {item.discount_percentage ? `-${item.discount_percentage}%` : null}
          </div>
        </div>

        <p className={styles.item_text}>{translations?.new}</p>

        <p className={styles.item_title}>{item.name}</p>

        <div className={styles.price_container}>
          {item.discounted_price ? (
            <>
              <span className={styles.original_price}>{item.price} azn</span>{" "}
              <p className={styles.current_price}>
                {item.discounted_price} azn
              </p>{" "}
            </>
          ) : (
            <span className={styles.current_price}>{item.price}</span>
          )}
        </div>

        <button className={styles.order_btn}>
          <img src={basketIcon} alt="Basket" />
          {translations.make_order}
        </button>
      </a>
    );
  };

  return (
    <SwipperComponent
      data={allServicesData}
      title={translations.services}
      renderItem={renderItem}
      slidesPerView={4}
      id="services-swipper"
    />
  );
}
