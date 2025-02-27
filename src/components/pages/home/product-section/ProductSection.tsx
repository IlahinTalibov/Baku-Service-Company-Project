import HomeProductCard from "../../../product-card-home/HomeProductCard";
import styles from "./ProductSection.module.scss";
import HomeHeroCardImage from "../../../../assets/images/pages/home/hero-section/homeheroCard.jpeg";

const ProductSection = () => {
  const productData = [
    {
      id: 1,
      image: HomeHeroCardImage,
      title: "Apple Airpods pro 2 new generation",
      price: "6.48 azn",
      oldPrice: "16.48 azn",
      discount: "-50%",
      buttonText: "Səbətə əlavə et",
    },
    {
      id: 2,
      image: HomeHeroCardImage,
      title: "Samsung Galaxy Buds Pro",
      price: "9999.99 azn",
      oldPrice: "9999.99 azn",
      discount: "-53%",
      buttonText: "Səbətə əlavə et",
    },
    {
      id: 3,
      image: HomeHeroCardImage,
      title: "Sony WH-1000XM4",
      price: "12.48 azn",
      oldPrice: "22.48 azn",
      discount: "-45%",
      buttonText: "Səbətə əlavə et",
    },
    {
      id: 4,
      image: HomeHeroCardImage,
      title: "Bose QuietComfort 35 II",
      price: "10.99 azn",
      oldPrice: "20.99 azn",
      discount: "-47%",
      buttonText: "Səbətə əlavə et",
    },
    {
      id: 5,
      image: HomeHeroCardImage,
      title: "JBL Flip 5 Bluetooth Speaker",
      price: "5444.48 azn",
      oldPrice: "1522.48 azn",
      discount: "-60%",
      buttonText: "Səbətə əlavə et",
    },
    {
      id: 6,
      image: HomeHeroCardImage,
      title: "Beats by Dre Studio3 Wireless",
      price: "1566.99 azn",
      oldPrice: "25333.99 azn",
      discount: "-38%",
      buttonText: "Səbətə əlavə et",
    },
    {
      id: 7,
      image: HomeHeroCardImage,
      title: "Beats by Dre Studio3 Wireless",
      price: "15.99 azn",
      oldPrice: "25.99 azn",
      discount: "-38%",
      buttonText: "Səbətə əlavə et",
    },
    {
      id: 8,
      image: HomeHeroCardImage,
      title: "Beats by Dre Studio3 Wireless",
      price: "15.99 azn",
      oldPrice: "25.99 azn",
      discount: "-38%",
      buttonText: "Səbətə əlavə et",
    },
  ];
  const handleButtonClick = (productId: number) => {
    console.log(`Product ${productId} added to basket`);
  };
  return (
    <section className={styles.productSection}>
      <div className="container">
        <div className={styles.titleContent}>
          <p className={styles.text}>Ən çox satılan məhsullar</p>
          <h2 className={styles.title}>Məhsullar</h2>
        </div>
        <div className={styles.cardBox}>
          {productData.map((product) => (
            <HomeProductCard
              key={product.id}
              image={product.image}
              title={product.title}
              price={product.price}
              oldPrice={product.oldPrice}
              discount={product.discount}
              buttonText={product.buttonText}
              onButtonClick={() => handleButtonClick(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
export default ProductSection;
