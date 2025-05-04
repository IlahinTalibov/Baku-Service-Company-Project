import { useEffect, useState } from "react";
import styles from "./Campaigns.module.scss";
import HomeCard from "../../home-card/HomeCard";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import basketIcon from "../../../assets/images/product-section/icon/ShoppingCart.svg";
import OffersWeek from "../home/offers-of-the-week/OffersWeek";
import CampaignsServices from "../../../pages/campaigns/campaignsSevice/CampaignsService";
import HomeServices from "../../../pages/home/homeService/HomeService";
import { useParams } from "react-router-dom";
import LoadingComponent from "../../LodingComponent/LoadingComponent";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import BasketServices from "../../basket/basketService/BasketService";
import { fetchBasketData } from "../../../redux/Slices/BasketSlice";
import { AxiosError } from "axios";
import { Modal } from "antd";
import Button from "../../shared/Button/MainButton";
import ReactLoading from "react-loading";
export default function CampaignsComponent() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingBasketAdd, setLoadingBasketAdd] = useState(false);
  const [loadingProductIds, setLoadingProductIds] = useState<Set<number>>(
    new Set()
  );

  const [showCamaing, setShowCamaing] = useState<{
    name: string | undefined;
    text: string | undefined;
    discount: string | undefined;
    start_date: string | undefined;
    cover_image: string | undefined;
    description: string | undefined;
  }>();
  const { id } = useParams();

  useEffect(() => {
    fetchLastViewedProducts();
  }, []);

  const translations = useSelector(
    (state: RootState) => state.translations.data
  );

  const fetchLastViewedProducts = async () => {
    try {
      const response = await CampaignsServices.lastViewProducts();
      if (response.success && response.related_products) {
        setProducts(response.related_products);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const getShowCampaing = async (camapingId: string | undefined) => {
      setLoading(true);
      try {
        const res = await HomeServices.ShowCamaing(camapingId);
        console.log("companigs", res.data);
        setShowCamaing(res.data);
      } catch (err) {
        console.log(err, "err");
      } finally {
        setLoading(false);
      }
    };
    getShowCampaing(id);
  }, [id]);
  const dispatch = useDispatch<AppDispatch>();

  const handleAddBasket = async (id: number) => {
    setLoadingBasketAdd(true);
    setLoadingProductIds((prev) => new Set(prev).add(id));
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
        showErrorModalForlogin(
          "Səbətinizə və ya sevimlilərinize məhsul əlavə etməmisdən əvvəl kabinetinizə daxil olun"
        );
      } else {
        showErrorModal("Bir hata oluştu.");
      }
    }
    setLoadingProductIds((prev) => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  };
  const showErrorModal = (message: string) => {
    Modal.error({
      title: translations.error,
      content: message,
      onOk() {},
    });
  };

  const showErrorModalForlogin = (message: string) => {
    Modal.warning({
      title: translations.info,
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
              {translations.login}
            </button>
          </div>
        </div>
      ),
      okText: translations.okay,
      onOk() {},
    });
  };
  const renderItem = (item: any) => {
    return (
      <a
        className={styles.swiper_item_service}
        href={`/productDetail/${item.id}`}
      >
        <div className={styles.swiper_image}>
          <img src={item.cover_image} alt={item.name} />
        </div>

        <p className={styles.item_text}>{translations.new}</p>

        <p className={styles.item_title}>{item.name}</p>

        <div className={styles.price_container}>
          {item.discount_price > 0 ? (
            <>
              <p className={styles.current_price}>{item.discount_price} AZN</p>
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
        {loadingProductIds.has(item.id) ? (
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "4px 24px",
              marginTop: "8px",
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
            onClick={() => handleAddBasket(Number(item.id))}
          />
        )}
      </a>
    );
  };
  if (loading) {
    return <LoadingComponent bgColor={"#fff"} />;
  }
  return (
    <section>
      <div className="container">
        <HomeCard
          customStyles={{
            homeCard: {
              padding: 24,
            },
            cardDiscount: {
              width: 100,
              height: 100,
              color: "#fff",
              fontSize: "32px",
              fontWeight: 500,
            },
            cardDate: {
              width: 137,
              height: 48,
              fontSize: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            },
            cardContentBottom: {},
            cardBottomTitle: {
              color: "#000000",
              fontWeight: 500,
              fontSize: 28,
              letterSpacing: 0.25,
              marginBottom: 8,
            },
            cardBottomText: {
              color: "#000000",
              fontWeight: "400",
              fontSize: 24,
              letterSpacing: 0.25,
            },
          }}
          id={1}
          date={showCamaing?.start_date}
          discount={showCamaing?.discount}
          title={showCamaing?.text}
          text={"20-30 Noyabr fürsətləri"}
          HomeHeroCard={showCamaing?.cover_image || "fallback-image-path.jpg"} // Fallback şəkil
        />
      </div>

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
          <p></p>
        )}
      </div>
    </section>
  );
}
