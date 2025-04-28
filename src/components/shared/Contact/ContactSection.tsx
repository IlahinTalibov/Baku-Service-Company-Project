import Button from "../Button/MainButton";
import styles from "./ContactSection.module.scss";
import contact_bg from "../../../assets/images/contact-section/contact_section_background.png";
import { useNavigate } from "react-router-dom";
const ContactSection = () => {
  const navigate = useNavigate();

  return (
    <section id={styles.contact_section}>
      <div className={styles.background_image}>
        <img src={contact_bg} alt="" />
        <div className={styles.gradient}></div>
        <div className="container">
          <div className={styles.contact_section}>
            <div className={styles.contact_section_content}>
              <h1 className={styles.contact_title}>Bizimlə əlaqə</h1>
              <div className={styles.contact_info}>
                <p className={styles.contact_text}>
                  Bizim mehriban müştəri dəstəyi komandamız istənilən problemdə
                  kömək etməyə hazırdır! Kiçik və böyük məişət əşyalarıyla bağlı
                  texniki dəstəyə ehtiyacınız varsa, bizə məlumat verməyiniz
                  kifayədir.
                </p>
                <p className={styles.contact_text}>
                  VIP Zəmanət Sertifikatı və Güzəştli servis xidməti
                </p>
              </div>
              <div className={styles.contact_button}>
                <Button
                  onClick={() => navigate("/contact")}
                  className={styles.contact_btn}
                  text="Bizimlə əlaqə"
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
