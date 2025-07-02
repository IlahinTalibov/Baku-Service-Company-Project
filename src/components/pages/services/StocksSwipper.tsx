import React, { useEffect, useState } from "react";
import styles from "./Services.module.scss";
import basketIcon from "../../../assets/images/product-section/icon/basket.svg";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import HomeServices from "../../../pages/home/homeService/HomeService";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import LoadingComponent from "../../LodingComponent/LoadingComponent";

export default function StocksSwipper() {
  const navigate = useNavigate();
  const [allServicesData, setAllServicesData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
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
  }, []);
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );


  const handleNavigateToServiceScreen = (serviceId: number, serviceGroupId: number) => {
    if (serviceGroupId === 25) {
      navigate(`/repair`);
    } else if (serviceGroupId === 26) {
      navigate(`/install`);
    } else {
      navigate(`/applyService`);
    }
  };
  if (loading) {
    return <LoadingComponent bgColor="#fff" />;
  }
  const renderItem = (item: any) => {
    return (
      <button
        id={`service-item-${item.id}`}
        onClick={() => handleNavigateToServiceScreen(item.id, item.service_group_id)}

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

        <p className={styles.item_text}>Yeni</p>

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
            <span className={styles.current_price}>{item.price} azn</span>
          )}
        </div>

        <button className={styles.order_btn}>
          <img src={basketIcon} alt="Basket" />
          {translations.make_order}
        </button>
      </button>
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
