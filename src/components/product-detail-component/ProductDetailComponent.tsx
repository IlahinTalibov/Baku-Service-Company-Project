import React, { useEffect, useState } from "react";
import style from "../product-detail/productDetail.module.scss";
import arrow_right from "../../assets/images/product-detail/ArrowRight.svg";
import heart_icon from "../../assets/images/product-detail/heartIcon.svg";
import HeartIconLight from "../../assets/images/product-section/icon/heartLight.svg";
import ReactLoading from "react-loading";

import { useNavigate, useParams } from "react-router-dom";
import { IColor, IProductDetail, IProductImg, IProductInfo } from "./type/Type";
import LoadingComponent from "../LodingComponent/LoadingComponent";
import HomeServices from "../../pages/home/homeService/HomeService";
import InfoAccordion from "./InfoAccordion";
import Comments from "./Comments";
import BasketServices from "../basket/basketService/BasketService";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../redux/store";
import { fetchBasketData } from "../../redux/Slices/BasketSlice";
import { fetchFavorites } from "../../redux/Slices/FavoriteSlice";
import { Modal } from "antd";
import { AxiosError } from "axios";
import InfoModalComponent from "../modalMessage/InfoModalMessage";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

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
    wishlist_status: true,
  });
  const [productDetail, setProductDetail] = useState<IProductInfo[]>([
    {
      key: "",
      info: "",
    },
  ]);
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage?.code
  );
  const [productColor, setProductColor] = useState<IColor[]>([]);
  const [loading, setLoading] = useState(true);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [activeModalIndex, setActiveModalIndex] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadingWishlist, setLoadingWishlist] = useState(false);
  const [loadingBasketAdd, setLoadingBasketAdd] = useState(false);

  const [scale, setScale] = useState(1);

  const handleImageClick = () => {
    setScale((prev) => (prev === 1 ? 1.5 : 1));
  };
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const handleAddBasket = async (id: number, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setLoadingBasketAdd(true);
    try {
      await BasketServices.AddBasket({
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
      }
    } finally {
      setLoadingBasketAdd(false);
    }
  };

  const handleAddToWishlist = async (id: number, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    const previousStatus = product.wishlist_status;
    setProduct((prev) => ({ ...prev, wishlist_status: !previousStatus }));
    setLoadingWishlist(true);
    try {
      await HomeServices.addProductToWishlist({
        product_id: id,
      });
      dispatch(fetchFavorites());
    } catch (error) {
      setProduct((prev) => ({ ...prev, wishlist_status: previousStatus }));

      if (error instanceof AxiosError) {
        InfoModalComponent({
          message: translations?.login_message,
          title: translations?.info,
          okText: translations?.okay,
          loginText: translations?.login,
        });
      }
    } finally {
      setLoadingWishlist(false);
    }
  };

  const fetchProductData = async (product_id: string | undefined) => {
    setLoading(true);
    try {
      const res = await HomeServices.ShowProduct({ id: product_id });
      setProductColor(res.colors);
      setProductImg(res.product.images);
      setProduct(res.product);
      setProductDetail(res.product_details);
    } catch (error: any) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductData(productId);
  }, [productId, selectedLanguage]);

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
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
  const translateValue = -currentIndex * 20;
  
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
    <div className={style.product_detail}>
      <div className={style.image_section}>
        <div className={style.main_image}>
          <Swiper
            key={currentIndex} // currentIndex dəyişdikdə Swiper yenidən render olur
            initialSlide={currentIndex}
            spaceBetween={10} // Şəkillər arasındakı boşluq
            slidesPerView={1} // Bir anda bir şəkil görünsün
            onSlideChange={(swiper: any) => setCurrentIndex(swiper.activeIndex)} // Hər şəkil dəyişəndə indeks yenilənir
          >
            {productImg && productImg.length > 0 ? (
              productImg.map((image, index) => (
                <SwiperSlide key={index}>
                  <img
                    src={image.path}
                    alt={`Product ${index + 1}`}
                    onClick={() => setIsImageModalOpen(true)}
                  />
                </SwiperSlide>
              ))
            ) : (
              <SwiperSlide>
                <img
                  src={product.cover_image}
                  alt="Product Cover"
                  onClick={() => setIsImageModalOpen(true)}
                />
              </SwiperSlide>
            )}
          </Swiper>
          <button className={style.heart_btn}>
            <img src={heart_icon} className={style.heart_icon} alt="" />
          </button>
        </div>

        <div className={style.thumbnail_images}>
          {productImg && productImg.length > 0 && (
            <>
              <button onClick={handlePrev} className={style.prev_button}>
                <img src={arrow_right} alt="" />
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
                      className={`${style.thumbnail_image} ${
                        currentIndex === index ? style.active_img : ""
                      }`}
                      onClick={() => {
                        setActiveModalIndex(index);
                        setCurrentIndex(index);
                      }}
                    />
                  ))}
                </div>
              </div>
              <button className={style.next_button} onClick={handleNext}>
                <img src={arrow_right} alt="" />
              </button>
            </>
          )}
        </div>
      </div>

      <div className={style.details_section}>
        <div className={style.new_badge}>
          {product.is_new === 1 && (
            <p className={style.item_text}>{translations?.new}</p>
          )}
        </div>
        <h1>{product.name}</h1>
        <p className={style.product_code}>{product.model_code}</p>
        <p className={style.description}>{product.description}</p>

        {productColor &&
          productColor.some((item) => item.color_code && item.name) && (
            <div className={style.colorOptions}>
              <h1>{translations?.color}</h1>
              <div className={style.colors}>
                {productColor.map((item) =>
                  item.color_code && item.name ? (
                    <div>
                      <p
                        style={{
                          textAlign: item?.name?.length > 3 ? "left" : "center",
                          marginBottom: 4,
                          fontSize: 14,
                        }}
                      >
                        {item.name}
                      </p>
                      <div
                        key={item.color_id}
                        className={style.color_container}
                        style={{
                          borderRadius: "10px",
                          border:
                            item.color_id === 15 ? "1px solid gray" : "none",
                        }}
                      >
                        <button
                          onClick={() =>
                            fetchProductData(String(item.product_id))
                          }
                          style={{ backgroundColor: item.color_code }}
                        ></button>
                      </div>
                    </div>
                  ) : null
                )}
              </div>
            </div>
          )}

        <div className={style.price}>
          <span className={style.old_price}>
            {product.discount_price ? `${product.price} AZN` : ""}
          </span>

          <span className={style.new_price}>
            {product.discount_price
              ? `${product.discount_price} AZN`
              : `${product.price} AZN`}
          </span>
        </div>

        <div className={style.actions}>
          <div className={style.actions_div}>
            <button
              className={style.order_button}
              onClick={(e) => {
                handleAddBasket(Number(productId), e);
                navigate("/basket");
              }}
            >
              <span>{translations.make_order}</span>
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
                <span>{translations.add_to_basket}</span>
              </button>
            )}
          </div>
          <div className={style.actions_div}>
            <button
              className={style.heart_btn}
              onClick={(e) => handleAddToWishlist(Number(productId), e)}
              style={{
                backgroundColor: product.wishlist_status ? "#DE3D31" : "#000",
              }}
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
              ) : (
                <img src={HeartIconLight} alt="Heart Icon" />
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

      <Modal
        open={isImageModalOpen}
        onCancel={() => {
          setIsImageModalOpen(false);
          setScale(1);
        }}
        footer={null}
        centered
        width={"100%"}
        className={style.detailImageModal}
      >
        <div className={style.detailImageModalContainer}>
          <div className={style.detailImageModal__title}>{product.name}</div>

          <div className={style.detailImageModal__wrapper}>
            <button
              className={`${style["detailImageModal__nav"]} ${style["detailImageModal__nav--prev"]}`}
              onClick={() =>
                setActiveModalIndex((prev) =>
                  prev === 0 ? productImg.length - 1 : prev - 1
                )
              }
            >
              ‹
            </button>

            <div
              className={style.detailImageModal__imageContainer}
              onClick={handleImageClick}
            >
              <img
                src={
                  productImg.length === 0
                    ? product.cover_image
                    : productImg[activeModalIndex]?.path
                }
                alt="Product Large"
                className={style.detailImageModal__image}
                style={{
                  transform: `scale(${scale})`,
                  transition: "transform 0.3s ease",
                }}
              />
            </div>

            <button
              className={`${style["detailImageModal__nav"]} ${style["detailImageModal__nav--next"]}`}
              onClick={() =>
                setActiveModalIndex((prev) =>
                  prev === productImg.length - 1 ? 0 : prev + 1
                )
              }
            >
              ›
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
