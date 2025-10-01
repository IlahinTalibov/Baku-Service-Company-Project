import { useEffect, useState } from "react";
import styles from "./campanigs.module.scss";
// import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import HomeHeroCard from "../../../../assets/images/pages/home/hero-section/homeheroCard.jpeg";
import HomeServices from "../../../../pages/home/homeService/HomeService";
import LoadingComponent from "../../../LodingComponent/LoadingComponent";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../../redux/store";
import { fetchBasketData } from "../../../../redux/Slices/BasketSlice";
import { fetchFavorites } from "../../../../redux/Slices/FavoriteSlice";
import { Link } from "react-router-dom";
import SwipperComponent from "../../../ui/swipper-component/SwipperComponent";

const CampaginHero = () => {
  const [cardData, setCardData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage?.code
  );
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await HomeServices.CampaignData();
        dispatch(fetchBasketData());
        dispatch(fetchFavorites());
        if (res.status && Array.isArray(res.data)) {
          setCardData(res.data);
        }
      } catch (error) {
        console.error(error, " data error");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [dispatch, selectedLanguage]);

  const renderItem = (card: any) => (
    <Link to={`/campaigns/${card.id}`}>
      <div className={styles.campanigsHeroCard}>
        {/* <div className={styles.campanigsHeroCardDate}>{card.start_date}</div> */}
        <div className={styles.campanigsHeroImg}>
          <img src={card.cover_image || HomeHeroCard} alt="hero" />
        </div>

        {card.discount > 0 && (
          <div className={styles.campanigsHeroCardDiscount}>
            <p className={styles.campanigsHeroDiscount}>{card.discount}</p>
          </div>
        )}
        <div className={styles.campanigsHeroCardBottom}>
          <p className={styles.campanigsHeroCardBottomTitle}>{card.name}</p>
          {card.description && (
            <p className={styles.campanigsHeroCardBottomText}>
              {card.description}
            </p>
          )}
        </div>
      </div>
    </Link>
  );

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
    <section className={styles.campanigsHeroSection}>
      <div className="container">
        {cardData.length > 0 ? (
          <SwipperComponent
            data={cardData}
            title={translations.campaigns}
            renderItem={renderItem}
            slidesPerView={2}
            MiddlePerView={2}
            SmallPerView={1}
          />
        ) : null}
      </div>
    </section>
  );
};

export default CampaginHero;
