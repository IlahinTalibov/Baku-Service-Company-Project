import React, { useEffect, useState } from "react";
import Button from "../shared/Button/MainButton";
import styles from "./HomeProductCard.module.scss";
import HeartIcon from "../../assets/images/product-section/icon/heart.svg";
import HeartLight from "../../assets/images/product-section/icon/heartLight.svg";
import BasketIcon from "../../assets/images/product-section/icon/ShoppingCart.svg";
import { Link } from "react-router-dom";
import HomeServices from "../../pages/home/homeService/HomeService";
import ReactLoading from "react-loading";
import { fetchFavorites } from "../../redux/Slices/FavoriteSlice";
import { AppDispatch } from "../../redux/store";
import { useDispatch } from "react-redux";
import { fetchBasketData } from "../../redux/Slices/BasketSlice";
import BasketServices from "../basket/basketService/BasketService";
import { Modal } from "antd"; // Ant Design Modal'ı import et
import { AxiosError } from "axios";

interface HomeProductCardProps {
  image: string;
  title: string;
  price: number;
  discount_price: number;
  discount: string;
  buttonText: string;
  onButtonClick?: () => void;
  customStyle?: React.CSSProperties;
  discountPosition?: string;
  productId: string;
  discount_percentage?: number;
  wishlistStatus?: boolean;
  isNew?: number;
}

const HomeProductCard: React.FC<HomeProductCardProps> = ({
  image,
  title,
  discount_percentage,
  price,
  discount_price,
  discount,
  buttonText,
  onButtonClick,
  customStyle,
  discountPosition,
  productId,
  wishlistStatus = false,
  isNew,
}) => {
  const [loading, setLoading] = useState(false);
  const [wishlistStatusState, setWishlistStatusState] =
    useState<boolean>(wishlistStatus);
  const [loadingBasketAdd, setLoadingBasketAdd] = useState(false);
  useEffect(() => {
    setWishlistStatusState(wishlistStatus);
  }, [wishlistStatus]);

  const dispatch = useDispatch<AppDispatch>();
  const handleAddToWishlist = async (id: number, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setLoading(true);
    console.log();

    try {
      const response = await HomeServices.addProductToWishlist({
        product_id: id,
      });
      if (response.status) {
        setWishlistStatusState(response.add_type);
        dispatch(fetchFavorites());
        // showSuccessModal(response.message)
      } else {
        setWishlistStatusState(response.add_type);
      }
    } catch (error) {
      console.log("Wishlist zamanı xəta baş verdi:", error);
      if (error instanceof AxiosError) {
        // showErrorModal(error?.response?.data?.message || "Bir hata oluştu.");
        showErrorModalForlogin(
          "Səbətinizə və ya sevimlilərinize məhsul əlavə etməmisdən əvvəl kabinetinizə daxil olun"
        );
      } else {
        showErrorModal("Bir hata oluştu.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddBasket = async (id: number) => {
    setLoadingBasketAdd(true);
    try {
      const response = await BasketServices.AddBasket({
        product_id: id,
        quantity: 1,
      });
      dispatch(fetchBasketData());
      console.log(response, "Basket add");
    } catch (error) {
      console.log("Basket add zamanı xəta baş verdi:", error);
      if (error instanceof AxiosError) {
        // showErrorModal(error?.response?.data?.message || "Bir hata oluştu.");
        showErrorModalForlogin(
          "Səbətinizə və ya sevimlilərinize məhsul əlavə etməmisdən əvvəl kabinetinizə daxil olun"
        );
      } else {
        showErrorModal("Bir hata oluştu.");
      }
    } finally {
      setLoadingBasketAdd(false);
    }
  };
  const showSuccessModal = (message: string) => {
    Modal.success({
      title: "Uğurlu",
      content: message,
      onOk() {},
    });
  };
  const showErrorModal = (message: string) => {
    Modal.error({
      title: "Xəta",
      content: message,
      onOk() {},
    });
  };

  const showErrorModalForlogin = (message: string) => {
    Modal.error({
      title: "Xəta",
      content: (
        <div className={styles.ModalErrorLogout}>
          <p>{message}</p>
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
              Daxil ol
            </button>
          </div>
        </div>
      ),
      okText: "Oxudum",
      onOk() {},
    });
  };

  return (
    <div className={styles.homeProductCard} style={customStyle}>
      <Link to={`/productDetail/${productId}`} key={productId}>
        <div className={styles.homeProductCardImgContainer}>
          <img
            src={image}
            alt="Home Hero"
            className={styles.homeProductCardImg}
          />
          {discount_percentage !== undefined && discount_percentage > 0 && (
            <div className={styles.productCardHeaderDiscount}>
              -{discount_percentage}%
            </div>
          )}

          <div
            className={styles.homeProductCardImgIcon}
            style={{
              background: wishlistStatusState ? "#de3d31" : "#fff",
            }}
            onClick={(e) => handleAddToWishlist(Number(productId), e)}
          >
            {loading ? (
              <div className={styles.loadingHeartIcon}>
                <ReactLoading
                  type={"spin"}
                  color={"#fff"}
                  height={"50%"}
                  width={"50%"}
                />
              </div>
            ) : wishlistStatusState ? (
              <img src={HeartLight} alt="Heart Icon" />
            ) : (
              <img src={HeartIcon} alt="Heart Icon" />
            )}
          </div>
        </div>
      </Link>
      <div className={styles.cardContent}>
        {isNew === 1 && <p className={styles.newAndOldText}>Yeni</p>}
        <h2 className={styles.productTitle}>{title}</h2>
        <div className={styles.priceContainer}>
          {/* {discount_percentage && discount_percentage > 0 ? (
            <>
              <p className={styles.oldPrice}>{price} azn</p>
              <p className={styles.price}>{discount_price} azn</p>
            </>
          ) : (
            <p className={styles.price}>{price} azn</p>
          )} */}
          {discount_price ? (
            <>
              <p className={styles.oldPrice}>{price} azn</p>
              <p className={styles.price}>{discount_price} azn</p>
            </>
          ) : (
            <p className={styles.price}>{price} azn</p>
          )}
        </div>
        {loadingBasketAdd ? (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              justifyContent: "center",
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
            className={styles.homeProductCardBtn}
            text={buttonText}
            icon={<img src={BasketIcon} alt="Basket Icon" />}
            onClick={() =>
              onButtonClick ? onButtonClick : handleAddBasket(Number(productId))
            }
          />
        )}
      </div>
    </div>
  );
};

export default HomeProductCard;
