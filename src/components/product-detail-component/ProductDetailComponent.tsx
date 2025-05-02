import React, { useEffect, useState } from "react";
import style from "../product-detail/productDetail.module.scss";
import arrow_right from "../../assets/images/product-detail/ArrowRight.svg";
import star_icon from "../../assets/images/product-detail/starIcon.svg";
import start_icon_fill from "../../assets/images/product-detail/starIconFill.svg";
import heart_icon from "../../assets/images/product-detail/heartIcon.svg";
import HeartIcon from "../../assets/images/product-section/icon/heart.svg";
import HeartIconLight from "../../assets/images/product-section/icon/heartLight.svg";
import ReactLoading from "react-loading";
import share_icon from "../../assets/images/product-detail/shareIcon.svg";
import basketIcon from "../../assets/images/header/icons/basket.svg";

import { useParams } from "react-router-dom";
import {
  IColor,
  IProduct,
  IProductDetail,
  IProductImg,
  IProductInfo,
} from "./type/Type";
import LoadingComponent from "../LodingComponent/LoadingComponent";
import HomeServices from "../../pages/home/homeService/HomeService";
import InfoAccordion from "./InfoAccordion";
import Comments from "./Comments";
import ErrorPage from "../errorPage/ErrorPage";
import BasketServices from "../basket/basketService/BasketService";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../redux/store";
import { fetchBasketData } from "../../redux/Slices/BasketSlice";
import { fetchFavorites } from "../../redux/Slices/FavoriteSlice";
import { Modal } from "antd";
import { AxiosError } from "axios";

export default function ProductDetailComponent() {
  const { productId } = useParams();
  const [productImg, setProductImg] = useState<IProductImg[]>([]);
  const [product, setProduct] = useState<IProductDetail>({
    brand_id: 0,
    category_id: 0,
    color_id: 0,
    country_id: 0,
    cover_image: "",
    created_at: "",
    created_by: 0,
    description: "",
    dimension: "",
    discount_price: 0,
    id: 0,
    images: 1,
    model_code: "",
    most_sels: 1,
    name: "",
    price: 2,
    product_group: "",
    slug: "",
    tracking_number: "",
    updated_at: "",
    updated_by: 2,
    warehouse_id: 1,
    weight: "",
    is_new: 0,
    wishlist_status: true
  });
  const [productDetail, setProductDetail] = useState<IProductInfo[]>([
    {
      key: "",
      info: "",
    },
  ]);

  const [productColor, setProductColor] = useState<IColor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadingWishlist, setLoadingWishlist] = useState(false);
  const [loadingBasketAdd, setLoadingBasketAdd] = useState(false);
  const [wishlistStatusState, setWishlistStatusState] =
    useState<boolean>(false);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const dispatch = useDispatch<AppDispatch>();

  const handleAddBasket = async (id: number, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setLoadingBasketAdd(true);
    try {
      const response = await BasketServices.AddBasket({
        product_id: id,
        quantity: 1,
      });
      dispatch(fetchBasketData());
    } catch (error) {
      if (error instanceof AxiosError) {
        showErrorModalForlogin("Səbətinizə və ya sevimlilərinize məhsul əlavə etməmisdən əvvəl kabinetinizə daxil olun")

      } else {
      }
    } finally {
      setLoadingBasketAdd(false);
    }
  };

  const handleAddToWishlist = async (id: number, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setLoadingWishlist(true);
    try {
      const response = await HomeServices.addProductToWishlist({
        product_id: id,
      });
      if (response.status) {
        setWishlistStatusState(response.add_type);
        dispatch(fetchFavorites());
      } else {
        setWishlistStatusState(response.add_type);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        showErrorModalForlogin("Səbətinizə və ya sevimlilərinize məhsul əlavə etməmisdən əvvəl kabinetinizə daxil olun")
      } else {
      }
    } finally {
      setLoadingWishlist(false);
    }
  };

  const fetchProductData = async (product_id: string | undefined) => {
    try {
      const res = await HomeServices.ShowProduct({ id: product_id });
      setProductColor(res.colors);
      // console.log(res.colors)
      setProductImg(res.product.images);
      setProduct(res.product);
      setWishlistStatusState(res.product.wishlist_status);
      setProductDetail(res.product_details);
      // console.log("detail", res.product)
    } catch (error: any) {
      setError(error.response);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductData(productId);
  }, [productId]);

  const handleThumbnailClick = (index: number) => {
    setCurrentIndex(index);
  };

  const handleNext = () => {
    if (productImg) {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % productImg.length);
    }
  };

  const handlePrev = () => {
    if (productImg) {
      setCurrentIndex((prevIndex) =>
        prevIndex === 0 ? productImg.length - 1 : prevIndex - 1
      );
    }
  };

  const translateValue = -currentIndex * 20;

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  if (loading) {
    return <LoadingComponent bgColor={"#fff"} />;
  }
  // if (error?.data?.success) {
  //   return (
  //     <ErrorPage errorCode={error?.status} errorMessage={error?.data?.message} />
  //   );
  // }

  const showErrorModalForlogin = (message: string) => {
    Modal.warning({
      title: "Məlumat",
      content: (
        <div className={style.ModalErrorLogout}>
          <p>{message}</p>
          <div>
            <button
              onClick={() => window.location.href = "/login"}
              style={{ color: "blue", cursor: "pointer", border: "none", background: "none" }}
            >
              Daxil ol
            </button>
            {/* və ya
            <button
              onClick={() => window.location.href = "/register"}
              style={{ color: "blue", cursor: "pointer", border: "none", background: "none" }}
            >
              Qeydiyyatdan keç
            </button> */}
          </div>
        </div>
      ),
      okText: "Oxudum",
      onOk() { },
    });
  };

  return (
    <div className={style.product_detail}>
      <div className={style.image_section}>
        <div className={style.main_image}>
          <img
            src={productImg[currentIndex]?.path || product.cover_image}
            alt="Product"
          />
          <button className={style.heart_btn}>
            <img src={heart_icon} className={style.heart_icon} />
          </button>
        </div>

        <div className={style.thumbnail_images}>
          {/* Eğer productImg dizisi varsa ve içinde resim varsa, göster */}
          {productImg && productImg.length > 0 && (
            <>
              <button onClick={handlePrev} className={style.prev_button}>
                <img src={arrow_right} />
              </button>
              <div className={style.thumbnailsContainer}>
                <div
                  className={style.thumbnails}
                  style={{ transform: `translateX(${translateValue}px)` }}
                >

                  {productImg.map((image, index) => (
                    <img
                      key={index}
                      src={image.path}
                      alt={`Thumbnail ${index + 1}`}
                      className={`${style.thumbnail_image} ${currentIndex === index ? style.active_img : ""
                        }`}
                      onClick={() => handleThumbnailClick(index)}
                    />
                  ))}
                </div>
              </div>

              <button className={style.next_button} onClick={handleNext}>
                <img src={arrow_right} />
              </button>
            </>
          )}
        </div>

      </div>

      <div className={style.details_section}>
        <div className={style.new_badge}>
          {product.is_new === 1 && <p className={style.item_text}>Yeni</p>}
        </div>
        <h1>{product.name}</h1>
        <p className={style.product_code}>{product.model_code}</p>
        <p className={style.description}>{product.description}</p>

        {/* <div className={style.rating}>
          <img src={start_icon_fill} />
          <img src={start_icon_fill} />
          <img src={start_icon_fill} />
          <img src={start_icon_fill} />
          <img src={star_icon} />
          <button className={style.comment_btn} onClick={toggleModal}>
            <span>10 Rəy</span>
          </button>
        </div> */}

        {productColor && productColor.some(item => item.color_code && item.name) && (
          <div className={style.colorOptions}>
            <h1>Rəng</h1>
            <div className={style.colors}>
              {productColor.map((item) => (
                item.color_code && item.name ? (
                  <div
                    key={item.color_id}
                    className={style.color_container}
                    style={{
                      borderRadius: "10px",
                      border: item.name.toLowerCase() === "ağ" ? "1px solid gray" : "none", // Add border for "Ag"
                    }}
                  >
                    {/* <p>{item.name}</p> */}
                    <button
                      onClick={() => fetchProductData(String(item.product_id))}
                      style={{ backgroundColor: item.color_code }}
                    ></button>
                  </div>
                ) : null
              ))}
            </div>
          </div>
        )}




        <div className={style.price}>
          <span className={style.old_price}>
            {product.discount_price ? `${product.price} AZN` : ""}
          </span>

          <span className={style.new_price}>
            {product.discount_price ? `${product.discount_price} AZN` : `${product.price} AZN`}
          </span>
        </div>

        <div className={style.actions}>
          <div className={style.actions_div}>
            <button className={style.order_button}>
              <span>Sifariş et</span>
            </button>
            {loadingBasketAdd ? (
              <div
                style={{
                  width: 200,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  paddingBottom: 24.5,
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
              <button
                onClick={(e) => handleAddBasket(Number(productId), e)}
                className={style.add_to_cart_button}
              >
                <span>Səbətə əlavə et</span>
              </button>
            )}
          </div>
          <div className={style.actions_div}>
            {/* // Dəyişiklik 1: Button stilində */}
            <button
              className={style.heart_btn}
              style={{
                background: wishlistStatusState ? "#DE3D31" : "white", // Burada wishlistStatusState istifadə edirik
                border: wishlistStatusState ? "none" : "1px solid #D9D9D9" // Əgər favoridədirsə border olmasın
              }}
              onClick={(e) => handleAddToWishlist(Number(productId), e)}
            >
              {loadingWishlist ? (
                <div className={style.loadingHeartIcon}>
                  <ReactLoading
                    type={"spin"}
                    color={"#fff"}
                    height={"50%"}
                    width={"50%"}
                  />
                </div>
              ) : wishlistStatusState ? ( // Burada da wishlistStatusState istifadə edirik
                <img src={HeartIconLight} alt="Heart Icon" />
              ) : (
                <img src={HeartIcon} alt="Heart Icon" />
              )}
            </button>




            {/* <button className={style.share_btn}>
              <img src={share_icon} />
            </button> */}
          </div>
        </div>

        <InfoAccordion data={productDetail} />

        <Comments isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
      </div>
    </div>
  );
}
