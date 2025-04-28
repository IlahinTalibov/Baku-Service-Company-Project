import React, { useState, useEffect } from "react";
import ProductsItemList from "../products/ProductsItemList";
import styles from "./Favorites.module.scss";
import basketIcon from "../../../assets/images/product-section/icon/basket.svg";
import HomeHeroCard from "../../../assets/images/pages/home/hero-section/homeheroCard.jpeg";
import CloseIcon from "../../../assets/images/Close.svg";
import HomeServices from "../../../pages/home/homeService/HomeService";

const FavoritesComponent = () => {
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const response = await HomeServices.getFavorites();

        if (response.status) {
          console.log("favorites", response.data)
          setFavorites(response.data);
        }
      } catch (error) {
        console.error("Mehsul gelmedi", error);
        setFavorites([]);
      }
    };

    fetchFavorites();
  }, []);

  const handleRemoveFromFavorites = async (productId: number) => {
    // console.log("Silinəcək məhsul ID-si:", productId);
    setLoading(true); // Silmə əməliyyatı başladıqda loadingi aktiv et
    try {
      const response = await HomeServices.removeFromWishlist(productId);

      if (response.status === true) {
        setFavorites((prevFavorites) =>
          prevFavorites.filter((item: any) => item.id !== productId)
        );
        // console.log("Məhsul uğurla silindi!");
      } else {
        // console.error("Silinmə zamanı xəta baş verdi:", response);
      }
    } catch (error) {
      // console.error("Xəta baş verdi:", error);
    } finally {
      setLoading(false); // Silmə bitdikdən sonra loadingi dayandır
    }
  };

  const handleClearFavorites = async () => {
    try {
      const res = await HomeServices.clearWishlist();
      console.log(res, "result");
      setFavorites([]);
    } catch (error) {
      console.error("Tüm favoriler silinirken hata oluştu:", error);
    }
  };

  const renderItem = (item: any) => {
    return (
      <div className={styles.swiper_item_service}>
        <div className={styles.swiper_image}>
          <img src={item.cover_image || HomeHeroCard} alt={item.title} />
          {item.discount_percentage && (
            <div className={styles.percent}>-{item.discount_percentage}%</div>
          )}

          <div
            className={styles.close_btn}
            onClick={() => handleRemoveFromFavorites(item.id)}
          >
            <img src={CloseIcon} alt="Close Icon" />
          </div>
        </div>

        <p className={styles.item_text}>Yeni</p>

        <p className={styles.item_title}>{item.name}</p>

        <div className={styles.price_container}>
          <span>{item.discount_price && (
            <span>{item.discount_price} AZN</span>
          )}
          </span>
          <p className={styles.current_price}>{item.price} azn</p>
        </div>

        <button className={styles.order_btn}>
          <img src={basketIcon} alt="Basket Icon" />
          Səbətə əlavə et
        </button>
      </div>
    );
  };

  return (
    <div className="container">
      {favorites.length > 0 && (
        <div className={styles.favorites_title_Cont}>
          <h1 className={styles.favorites_title}>Sevimlilərim</h1>
          <button
            className={styles.clear_all_btn}
            onClick={handleClearFavorites}
          >
            Hamısını Sil
            
          </button>
        </div>
      )}

      <div className={styles.favorites_items_container}>
        {loading ? (
          <p>Yüklənir...</p>
        ) : favorites.length === 0 ? (
          <p
            style={{
              textAlign: "center",
              fontSize: 24,
              fontWeight: "500",
              marginTop: "80px",
            }}
          >
            Sevimli məhsul yoxdur
          </p>
        ) : (
          <ProductsItemList
            columns={4}
            data={favorites}
            renderCard={renderItem}
          />
        )}
      </div>
    </div>
  );
};

export default FavoritesComponent;
