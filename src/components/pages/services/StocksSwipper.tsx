import styles from "./Services.module.scss";
import swiperimg from "../../../assets/images/services-swipper/fixed-height.png";
import basketIcon from "../../../assets/images/product-section/icon/basket.svg";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import { useNavigate } from "react-router-dom";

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

export default function StocksSwipper() {
  const navigate = useNavigate();

  const handleNavigateToRepairScreen = () => {
    navigate("/itemRepair");
  };

  const renderItem = (item: any) => {
    return (
      <button
        onClick={handleNavigateToRepairScreen}
        className={styles.swiper_item_service}
      >
        <div className={styles.swiper_image}>
          <img src={item.image} alt={item.title} />
          <div className={styles.percent}>-50%</div>
        </div>

        <p className={styles.item_text}>Yeni</p>

        <p className={styles.item_title}>Paltar yuyan təmiri</p>

        <div className={styles.price_container}>
          <span>60.00 azn</span>

          <p className={styles.current_price}>40.00 azn</p>
        </div>

        <button className={styles.order_btn}>
          <img src={basketIcon} alt="" />
          Sifariş et
        </button>
      </button>
    );
  };

  return (
    <SwipperComponent
      data={data}
      title="Paltaryuyan maşın üçün ehdiyyat hissələr"
      renderItem={renderItem}
      slidesPerView={4}
    />
  );
}
