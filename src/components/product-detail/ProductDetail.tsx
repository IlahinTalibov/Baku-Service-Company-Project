import OffersWeek from "../pages/home/offers-of-the-week/OffersWeek";
import style from "./productDetail.module.scss";
import ProductDetailComponent from "../product-detail-component/ProductDetailComponent";


const ProductDetail = () => {
    return (
    <section className={style.product_detail_section}>
      <div className="container">
        <ProductDetailComponent />
      </div>

      <OffersWeek />
    </section>
  );
};

export default ProductDetail;
