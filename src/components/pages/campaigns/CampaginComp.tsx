import React, { useEffect, useState } from "react";
import styles from "./Campaigns.module.scss";
import HomeCard from "../../home-card/HomeCard";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import basketIcon from "../../../assets/images/product-section/icon/basket.svg";
import OffersWeek from "../home/offers-of-the-week/OffersWeek";
import CampaignsServices from "../../../pages/campaigns/campaignsSevice/CampaignsService";
import HomeServices from "../../../pages/home/homeService/HomeService";
import { Link, useParams } from "react-router-dom";
import LoadingComponent from "../../LodingComponent/LoadingComponent";

export default function CampaignComp() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showCamaing, setShowCamaing] = useState<{
    name: string | undefined;
    text: string | undefined;
    discount: string | undefined;
    date: string | undefined;
    cover_image: string | undefined;
    description: string | undefined;
  }>();
  const { id } = useParams();

  useEffect(() => {
    fetchLastViewedProducts();
  }, []);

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
        setShowCamaing(res.data);
      } catch (err) {
        console.log(err, "err");
      } finally {
        setLoading(false);
      }
    };
    getShowCampaing(id);
  }, [id]);

  const renderItem = (item: any) => {
    return (
     <Link  to={`/productDetail/${item.id}`}>
      <button className={styles.swiper_item_service}>
        <div className={styles.swiper_image}>
          <img src={item.cover_image} alt={item.name} />
        </div>

        <p className={styles.item_text}>Yeni</p>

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

        <button className={styles.order_btn}>
          <img src={basketIcon} alt="Səbətə əlavə et" />
          Səbətə əlavə et
        </button>
      </button>
     </Link>

    );
  };
  if (loading) {
    return <LoadingComponent bgColor={"#fff"} />;
  }
  return (
    <section>
      {/* <div className="container"> */}
      {/* <HomeCard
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
          date={showCamaing?.date}
          discount={showCamaing?.discount}
          title={showCamaing?.text}
          text={"20-30 Noyabr fürsətləri"}
          HomeHeroCard={showCamaing?.cover_image || "fallback-image-path.jpg"} // Fallback şəkil
        />
      </div> */}

      <OffersWeek isControlBtnsVisible={false} />

      <div className="container">
        {products.length > 0 ? (
          <SwipperComponent
            data={products}
            title="Son baxdıqlarınız"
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
