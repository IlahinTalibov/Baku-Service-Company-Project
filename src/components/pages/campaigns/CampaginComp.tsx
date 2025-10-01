import { useEffect, useState } from "react";
import styles from "./Campaigns.module.scss";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import basketIcon from "../../../assets/images/product-section/icon/ShoppingCart.svg";
import OffersWeek from "../home/offers-of-the-week/OffersWeek";
import CampaignsServices from "../../../pages/campaigns/campaignsSevice/CampaignsService";
import LoadingComponent from "../../LodingComponent/LoadingComponent";
import { AppDispatch, RootState } from "../../../redux/store";
import { useDispatch, useSelector } from "react-redux";
import { Modal } from "antd";
import BasketServices from "../../basket/basketService/BasketService";
import { fetchBasketData } from "../../../redux/Slices/BasketSlice";
import ReactLoading from "react-loading";
import { AxiosError } from "axios";
import Button from "../../shared/Button/MainButton";
import ModalMessage from "../../modalMessage/ModalMessage";
import { fetchFavorites } from "../../../redux/Slices/FavoriteSlice";
import HomeServices from "../../../pages/home/homeService/HomeService";
import HeartIcon from "../../../assets/images/product-section/icon/heart.svg";
import HeartLight from "../../../assets/images/product-section/icon/heartLight.svg";
import InfoModalComponent from "../../modalMessage/InfoModalMessage";

export default function CampaignComp() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingProductIds, setLoadingProductIds] = useState<Set<number>>(
    new Set()
  );
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage?.code
  );
  const [wishlistStatuses, setWishlistStatuses] = useState<
    Record<number, boolean>
  >({});
  const [wishlistLoading, setWishlistLoading] = useState<
    Record<number, boolean>
  >({});

  useEffect(() => {
    fetchLastViewedProducts();
  }, [selectedLanguage]);

  const translations = useSelector(
    (state: RootState) => state.translations.data
  );

  const dispatch = useDispatch<AppDispatch>();

  const fetchLastViewedProducts = async () => {
    try {
      const response = await CampaignsServices.lastViewProducts();
      if (response.success && response.related_products) {
        setProducts(response.related_products);
        // İlk yüklənmədə wishlist statuslarını təyin et
        const initialStatuses = response.related_products.reduce(
          (acc: Record<number, boolean>, product: any) => {
            acc[product.id] = product.wishlistStatus || false;
            return acc;
          },
          {}
        );
        setWishlistStatuses(initialStatuses);
      } else {
        setProducts([]);
      }
    } catch (error) {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBasket = async (id: number) => {
    setLoadingProductIds((prev) => new Set(prev).add(id));
    try {
      const response = await BasketServices.AddBasket({
        product_id: id,
        quantity: 1,
      });
      dispatch(fetchBasketData());
    } catch (error) {
      if (error instanceof AxiosError) {
        InfoModalComponent({
          message: translations?.login_message,
          title: translations?.info,
          okText: translations?.okay,
          loginText: translations?.login,
        });
      } else {
        Modal.error({
          title: translations?.error,
          content: "Nə isə səhv getdi",
          okText: translations?.okay,
        });
      }
    } finally {
      setLoadingProductIds((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  const handleAddToWishlist = async (id: number, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();

    setWishlistLoading((prev) => ({ ...prev, [id]: true }));

    try {
      // Optimistik update
      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.id === id
            ? { ...product, wishlist_status: !product.wishlist_status }
            : product
        )
      );

      const response = await HomeServices.addProductToWishlist({
        product_id: id,
      });
      if (response.status) {
        dispatch(fetchFavorites());
      } else {
        setProducts((prevProducts) =>
          prevProducts.map((product) =>
            product.id === id
              ? { ...product, wishlist_status: !product.wishlist_status }
              : product
          )
        );
      }
    } catch (error) {
      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.id === id
            ? { ...product, wishlist_status: !product.wishlist_status }
            : product
        )
      );

      if (error instanceof AxiosError) {
        Modal.warning({
          title: translations?.info,
          content: (
            <div className={styles.ModalErrorLogout}>
              <p>
                Səbətinizə və ya sevimlilərinize məhsul əlavə etməmisdən əvvəl
                kabinetinizə daxil olun
              </p>
              <div>
                <button
                  onClick={() => (window.location.href = "/login")}
                  style={{
                    color: "blue",
                    cursor: "pointer",
                    border: "none",
                    background: "none",
                  }}
                >
                  {translations.login}
                </button>
              </div>
            </div>
          ),
          okText: translations?.okay,
        });
      } else {
        Modal.error({
          title: translations?.error,
          content: "Bir xəta baş verdi",
          okText: translations?.okay,
        });
      }
    } finally {
      setWishlistLoading((prev) => ({ ...prev, [id]: false }));
    }
  };

  const renderItem = (item: any) => {
    const isWishlistLoading = wishlistLoading[item.id] || false;
    const isInWishlist = item.wishlist_status;
    return (
      <div className={styles.swiper_item_service}>
        <a href={`/productDetail/${item.id}`}>
          <div className={styles.swiper_image}>
            <img src={item.cover_image} alt={item.name} />
          </div>
          {item.is_new === 1 && (
            <p className={styles.item_text}>{translations.new}</p>
          )}
          <div
            className={styles.homeProductCardImgIcon}
            style={{
              background: isInWishlist ? "#de3d31" : "#fff",
            }}
            onClick={(e) => handleAddToWishlist(item.id, e)}
          >
            {isWishlistLoading ? (
              <div className={styles.loadingHeartIcon}>
                <ReactLoading
                  type={"spin"}
                  color={"#fff"}
                  height={"50%"}
                  width={"50%"}
                />
              </div>
            ) : isInWishlist ? (
              <img src={HeartLight} alt="Heart Icon" />
            ) : (
              <img src={HeartIcon} alt="Heart Icon" />
            )}
          </div>

          <p className={styles.item_title}>{item.name}</p>

          <div className={styles.price_container}>
            {item.discount_price > 0 ? (
              <>
                <p className={styles.current_price}>
                  {item.discount_price} AZN
                </p>
                {item.price !== item.discount_price && (
                  <>
                    <span>{item.price} AZN</span>
                    <div className={styles.percent}>
                      -{item.discount_percentage}%
                    </div>
                  </>
                )}
              </>
            ) : (
              <p className={styles.current_price}>{item.price} AZN</p>
            )}
          </div>
        </a>
        {loadingProductIds.has(item.id) ? (
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "54px",
            }}
          >
            <ReactLoading
              type={"spin"}
              color={"#3983f0"}
              height={"10%"}
              width={"10%"}
            />
          </div>
        ) : (
          <Button
            className={styles.order_btn}
            text={translations.add_to_basket}
            icon={<img src={basketIcon} alt="Basket Icon" />}
            onClick={() => handleAddBasket(item.id)}
          />
        )}
      </div>
    );
  };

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

  return (
    <section>
      <OffersWeek isControlBtnsVisible={false} />
      <div className="container">
        {products.length > 0 ? (
          <SwipperComponent
            data={products}
            title={translations.last_viewed}
            renderItem={renderItem}
            slidesPerView={4}
          />
        ) : (
          ""
        )}
      </div>
    </section>
  );
}
