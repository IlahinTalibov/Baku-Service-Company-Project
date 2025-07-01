import Button from "../Button/MainButton";
import styles from "./ContactSection.module.scss";
import contact_bg from "../../../assets/images/contact-section/contact_section_background.png";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import BcgImg from "../../../assets/images/contact-section/WhatsApp Image 2025-07-01 at 12.11.31_2ae43c94.jpg"
const ContactSection = () => {
  const navigate = useNavigate();
   const translations  = useSelector(
    (state: RootState) => state.translations.data
  );
  return (
    <section id={styles.contact_section}>
      <div className={styles.background_image}>
        <img src={BcgImg} alt="" />
        <div className={styles.gradient}></div>
        <div className="container">
          <div className={styles.contact_section}>
            <div className={styles.contact_section_content}>
              <h1 className={styles.contact_title}>
                {translations.contact_us}
              </h1>
              <div className={styles.contact_info}>
                <p className={styles.contact_text}>
                  {translations.contact_us_text}
                </p>
                <p className={styles.contact_text}>{translations.vip_offer}</p>
              </div>
              <div className={styles.contact_button}>
                <Button
                  onClick={() => navigate("/contact")}
                  className={styles.contact_btn}
                  text={translations.contact_us}
                ></Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
