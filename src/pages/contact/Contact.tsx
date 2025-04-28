import React from "react";
import styles from "./Contact.module.scss";
import email from "../../assets/images/pages/contact/email.svg";
import location from "../../assets/images/pages/contact/location.svg";
import phone from "../../assets/images/pages/contact/phone.svg";
import searchIcon from "../../assets/images/pages/contact/searchIcon.svg";
import Button from "../../components/shared/Button/MainButton";
import addresses from "../../constants/addresses";
import ContactFormComponent from "../../components/contactFormComponent/ContactFormComponent";
import Adress from "../adress/Adress";

const Contact = () => {


  return (
    <div id={styles.contact_page}>
      <section className={styles.contact_section}>
        <div className="container">
          <div className={styles.contact_section_box}>
            <div className={styles.comtact_informations}>
              <h1 className={styles.contact_title}>Bizimlə əlaqə</h1>
              <p className={styles.contact_text}>
                Bizim mehriban müştəri dəstəyi komandamız istənilən problemdə
                kömək etməyə hazırdır! Kiçik və böyük məişət əşyalarıyla bağlı
                texniki dəstəyə ehtiyacınız varsa, bizə məlumat verməyiniz
                kifayədir.
              </p>
              <p className={styles.guarantee}>
                VIP Zəmanət Sertifikatı və Güzəştli servis xidməti
              </p>
              <div className={styles.email_phone_number}>
                <div className={styles.info_box}>
                  <img src={email} alt="email" />
                  <p className={styles.info}>info@bakuservice.az</p>
                </div>
                <div className={styles.info_box}>
                  <img src={phone} alt="phone number" />
                  <p className={styles.info}>*991</p>
                </div>
              </div>
              <div className={styles.locations_section}>
                <div className={styles.location}>
                  <div className={styles.icon_box}>
                    <img src={location} alt="location" />
                  </div>
                  <div className={styles.locate_text}>
                    <p>Rəqəmsal texnikanın təmiri</p>
                    <p>Əhməd Rəcəbli 177</p>
                  </div>
                </div>
                <div className={styles.location}>
                  <div className={styles.icon_box}>
                    <img src={location} alt="location" />
                  </div>
                  <div className={styles.locate_text}>
                    <p>Rəqəmsal texnikanın təmiri</p>
                    <p>Əhməd Rəcəbli 177</p>
                  </div>
                </div>
              </div>
            </div>
            <ContactFormComponent />
          </div>
            <Adress/>
        </div>
      </section>

    </div>
  );
};

export default Contact;
