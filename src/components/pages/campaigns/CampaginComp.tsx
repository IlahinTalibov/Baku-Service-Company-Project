import { useEffect, useState } from "react";
import styles from "./Campaigns.module.scss";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import basketIcon from "../../../assets/images/product-section/icon/basket.svg";
import OffersWeek from "../home/offers-of-the-week/OffersWeek";
import CampaignsServices from "../../../pages/campaigns/campaignsSevice/CampaignsService";
import { Link } from "react-router-dom";
import LoadingComponent from "../../LodingComponent/LoadingComponent";
import { RootState } from "../../../redux/store";
import { useSelector } from "react-redux";

export default function CampaignComp() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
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

  const renderItem = (item: any) => {
    return (
      <Link to={`/productDetail/${item.id}`}>
        <button className={styles.swiper_item_service}>
          <div className={styles.swiper_image}>
            <img src={item.cover_image} alt={item.name} />
          </div>
          <p className={styles.item_text}>{translations.new}</p>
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
          <button className={styles.order_btn}>
            <img src={basketIcon} alt={translations.add_to_basket} />
            {translations.add_to_basket}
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
