import ProductsItemList from "../products/ProductsItemList";
import styles from "./Favorites.module.scss";
import basketIcon from "../../../assets/images/product-section/icon/basket.svg";
import HomeHeroCard from "../../../assets/images/pages/home/hero-section/homeheroCard.jpeg";

import CloseIcon from "../../../assets/images/Close.svg";
const data = [
  {
    id: 1,
    title: "Güzəştli xidmətlə bağlı yeniliklər",
    image: HomeHeroCard,
  },
  {
    id: 1,
    title: "Güzəştli xidmətlə bağlı yeniliklər",
    image: HomeHeroCard,
  },
  {
    id: 1,
    title: "Güzəştli xidmətlə bağlı yeniliklər",
    image: HomeHeroCard,
  },
  {
    id: 1,
    title: "Güzəştli xidmətlə bağlı yeniliklər",
    image: HomeHeroCard,
  },
  {
    id: 1,
    title: "Güzəştli xidmətlə bağlı yeniliklər",
    image: HomeHeroCard,
  },
  {
    id: 1,
    title: "Güzəştli xidmətlə bağlı yeniliklər",
    image: HomeHeroCard,
  },
];

export default function FavoritesComponent() {
  const renderItem = (item: any) => {
    return (
      <button onClick={() => {}} className={styles.swiper_item_service}>
        <div className={styles.swiper_image}>
          <img src={item.image} alt={item.title} />
          <div className={styles.percent}>-50%</div>
          <div className={styles.close_btn}>
            <img src={CloseIcon} alt="" />
          </div>
        </div>

        <p className={styles.item_text}>Yeni</p>

        <p className={styles.item_title}>Paltar yuyan təmiri</p>

        <div className={styles.price_container}>
          <span>60.00 azn</span>

          <p className={styles.current_price}>40.00 azn</p>
        </div>

        <button className={styles.order_btn}>
          <img src={basketIcon} alt=""/>
          Sifariş et
        </button>
      </button>
    );
  };

  return (
    <div className="container">
      <h1 className={styles.favorites_title}>Sevimlilərim</h1>

      <div className={styles.favorites_items_container}>
        <ProductsItemList columns={4} data={data} renderCard={renderItem} />
      </div>
    </div>
  );
}
