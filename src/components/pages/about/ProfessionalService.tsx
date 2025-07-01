import serviceImg from "../../../assets/images/pages/about/bg.png";
import serviceImg2 from "../../../assets/images/pages/about/bg (1).png";
import serviceImg3 from "../../../assets/images/pages/about/bg (3).png";
import serviceImg4 from "../../../assets/images/pages/home/hero-section/imageSwiper.jpeg";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import styles from "./aboutComponent.module.scss";
const images = [
  serviceImg4,
  serviceImg2,
  serviceImg3,
  serviceImg,
  serviceImg2,
  serviceImg3,
];

const renderItem = (item: any) => {
  return (
    <div className={styles.image_service}>
      <img
        className={styles.img}
        src={item}
        alt=""
      />
    </div>
  );
};

export default function ProfessionalService() {
  const translations  = useSelector(
    (state: RootState) => state.translations.data
  );

  return (
    <SwipperComponent
      title={translations.professional_service}
      data={images}
      renderItem={renderItem}
    />
  );
}
