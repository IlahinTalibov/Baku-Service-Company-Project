import HomeProductCard from "../../../product-card-home/HomeProductCard";
import styles from "./ProductSection.module.scss";
import HomeHeroCardImage from "../../../../assets/images/pages/home/hero-section/homeheroCard.jpeg";
import { useEffect, useState } from "react";
import HomeServices from "../../../../pages/home/homeService/HomeService";
import { useNavigate } from "react-router-dom";
import BasketServices from "../../../basket/basketService/BasketService";
import { fetchBasketData } from "../../../../redux/Slices/BasketSlice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../../redux/store";

const ProductSection = () => {
  const [bestSelData, setBestSel] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const [loadingBasketAdd, setLoadingBasketAdd] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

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

  const handleAddBasket = async (id: number, event: React.MouseEvent): Promise<void> => {
    event.preventDefault();
    event.stopPropagation();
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
    } finally {
      setLoadingBasketAdd(false);
    }
  };

  const handleButtonClick = (productId: number) => {
    navigate(`/product-details/${productId}`);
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
            bestSelData.map((product) => (
              <HomeProductCard
                key={product.id}
                productId={product.id}
                image={product.cover_image || HomeHeroCardImage}
                title={product.name}
                discount_percentage={product.discount_percentage}
                discount_price={product.discount_price}
                price={product.price}
                discount={product.discount_price}
                buttonText={"Elave et"}
                wishlistStatus={product.wishlist_status}
              />
            ))
          ) : (
            <p>məhsul tapılmadı</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
