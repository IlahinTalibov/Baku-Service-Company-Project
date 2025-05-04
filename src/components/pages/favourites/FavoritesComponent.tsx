import React, { useState, useEffect } from "react";
import ProductsItemList from "../products/ProductsItemList";
import styles from "./Favorites.module.scss";
import BasketIcon from "../../../assets/images/product-section/icon/ShoppingCart.svg";
import HomeHeroCard from "../../../assets/images/pages/home/hero-section/homeheroCard.jpeg";
import CloseIcon from "../../../assets/images/Close.svg";
import ReactLoading from "react-loading";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import HomeServices from "../../../pages/home/homeService/HomeService";
import BasketServices from "../../basket/basketService/BasketService";
import { fetchBasketData } from "../../../redux/Slices/BasketSlice";
import LoadingComponent from "../../LodingComponent/LoadingComponent";
import { Link } from "react-router-dom"; // Add Link for routing
import EmptyData from "../../emptyData/emptyData";
import {
  clearFavorites,
  removeFavorite,
} from "../../../redux/Slices/FavoriteSlice";

const FavoritesComponent = () => {
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loadingBasketAdd, setLoadingBasketAdd] = useState<any>({});
  const [favoritesCount, setFavoritesCount] = useState(0); // New state for the count
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    setLoading(true);
    const fetchFavorites = async () => {
      try {
        const response = await HomeServices.getFavorites();

        if (response.status) {
          setFavorites(response.data);
          setFavoritesCount(response.data.length); // Update count after fetching favorites
        }
      } catch (error) {
        console.error("Məhsul gəlmədi", error);
        setFavorites([]);
        setFavoritesCount(0); // Set count to 0 if there's an error
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, []);

  const translations = useSelector(
    (state: RootState) => state.translations.data
  );

  const handleRemoveFromFavorites = async (productId: number) => {
    setLoading(true);
    try {
      const response = await HomeServices.removeFromWishlist(productId);

      if (response.status === true) {
        dispatch(removeFavorite(productId)); // Dispatch action to update favorites count
      }
    } catch (error) {
      console.error("Xəta baş verdi:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleClearFavorites = async () => {
    try {
      const res = await HomeServices.clearWishlist();
      dispatch(clearFavorites()); // Dispatch action to clear the Redux favorites
      setFavorites([]); // Clear the local state as well
      setFavoritesCount(0); // Reset the count in the local state
    } catch (error) {
      console.error("Tüm favoriler silinirken xəta oluştu:", error);
    }
  };

  const handleAddToBasket = async (id: number) => {
    setLoadingBasketAdd((prevState: any) => ({
      ...prevState,
      [id]: true, // Start loading for this specific product
    }));

    try {
      const response = await BasketServices.AddBasket({
        product_id: id,
        quantity: 1,
      });
      dispatch(fetchBasketData());
    } catch (error) {
      console.error("Səbətə əlavə zamanı xəta baş verdi:", error);
    } finally {
      setLoadingBasketAdd((prevState: any) => ({
        ...prevState,
        [id]: false,
      }));
    }
  };

  if (loading) {
    return <LoadingComponent bgColor="#fff" />;
  }

  const renderItem = (item: any) => {
    return (
      <div className={styles.swiper_item_service} key={item.id}>
        <div className={styles.swiper_image}>
          <Link to={`/productDetail/${item.id}`}>
            <img src={item.cover_image || HomeHeroCard} alt={item.title} />
          </Link>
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

        <p className={styles.item_text}>{translations.new}</p>

        <p className={styles.item_title}>{item.name}</p>

        <div className={styles.price_container}>
          <span>
            {item.discount_price && <span>{item.discount_price} AZN</span>}
          </span>
          <p className={styles.current_price}>{item.price} azn</p>
        </div>

        <button
          className={styles.order_btn}
          onClick={() => handleAddToBasket(item.id)}
        >
          {loadingBasketAdd[item.id] ? (
            <ReactLoading
              type={"spin"}
              color={"#3983f0"}
              height={"20px"}
              width={"20px"}
            />
          ) : (
            <>
              <img src={BasketIcon} alt="Basket Icon" />
              {translations.add_to_basket}
            </>
          )}
        </button>
      </div>
    );
  };

  return (
    <div className="container">
      {favorites.length > 0 ? (
        <>
          <div className={styles.favorites_title_Cont}>
            <h1 className={styles.favorites_title}>
              {translations.my_wishlist}
            </h1>
            <button
              className={styles.clear_all_btn}
              onClick={handleClearFavorites}
            >
              {translations.delete_all}
            </button>
          </div>

          <div className={styles.favorites_items_container}>
            <ProductsItemList
              columns={4}
              data={favorites}
              renderCard={renderItem}
            />
          </div>
        </>
      ) : (
        <EmptyData title={translations.no_wishlist_data} />
      )}
    </div>
  );
};

export default FavoritesComponent;
