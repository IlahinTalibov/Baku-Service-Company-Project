import HomeProductCard from "../../../product-card-home/HomeProductCard";
import styles from "./ProductSection.module.scss";
import HomeHeroCardImage from "../../../../assets/images/pages/home/hero-section/homeheroCard.jpeg";
import { useEffect, useState } from "react";
import HomeServices from "../../../../pages/home/homeService/HomeService";
import Button from "../../../shared/Button/MainButton";
const ProductSection = () => {
  const [bestSelData, setBestSel] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [moreProduct, setMoreProduct] = useState(12);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await HomeServices.MostSellerData();
        if (res.status && Array.isArray(res.data)) {
          setBestSel(res.data);
        } else {
          setError("Error");
        }
      } catch (error) {
        setError("xeta");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleMoreData = () => {
    if (moreProduct >= bestSelData.length) {
      setMoreProduct(12);
    } else {
      setMoreProduct(moreProduct + 8);
    }
  };

  return (
    <section className={styles.productSection}>
      <div className="container">
        <div className={styles.titleContent}>
          <p className={styles.text}>Ən çox satılan məhsullar</p>
          <h2 className={styles.title}>Məhsullar</h2>
        </div>

        <div className={styles.cardBox}>
          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <p>{error}</p>
          ) : bestSelData.length > 0 ? (
            bestSelData
              .slice(0, moreProduct)
              .map((product, index) => (
                <HomeProductCard
                  key={index}
                  productId={product.id}
                  image={product.cover_image || HomeHeroCardImage}
                  title={product.name}
                  discount_percentage={product.discount_percentage}
                  discount_price={product.discount_price}
                  price={product.price}
                  discount={product.discount_price}
                  buttonText={"Səbətə əlavə et"}
                  wishlistStatus={product.wishlist_status}
                  isNew={product.is_new}
                />
              ))
          ) : (
            <p>məhsul tapılmadı</p>
          )}
        </div>
        <div className={styles.more_btn}>
          {bestSelData.length > 12 && (
            <Button
              text={`${
                moreProduct >= bestSelData.length
                  ? "Daha az göstər"
                  : "Daha çox"
              }`}
              onClick={handleMoreData}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
