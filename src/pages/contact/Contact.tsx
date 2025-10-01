import styles from "./Contact.module.scss";
import email from "../../assets/images/pages/contact/email.svg";
import phone from "../../assets/images/pages/contact/phone.svg";
import ContactFormComponent from "../../components/contactFormComponent/ContactFormComponent";
import Adress from "../adress/Adress";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { useEffect, useState } from "react";
import { useAppDispatch } from "../../hooks/hook";
import { getTranslations } from "../../redux/Slices/dictionarySlice";
import LoadingComponent from "../../components/LodingComponent/LoadingComponent";

const Contact = () => {
  // const [loading, setLoading] = useState(false);
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
  const translationsLoading = useSelector(
    (state: RootState) => state.translations.loading
  );

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getTranslations());
  }, [dispatch]);

  if (translationsLoading) {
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
    <div id={styles.contact_page}>
      <section className={styles.contact_section}>
        <div className="container">
          <div className={styles.contact_section_box}>
            <div className={styles.comtact_informations}>
              <h1 className={styles.contact_title}>
                {translations.contact_us}
              </h1>
              <p className={styles.contact_text}>{translations.contact_text}</p>
              <p className={styles.guarantee}>{translations.vip_offer}</p>
              <div className={styles.email_phone_number}>
                <div className={styles.info_box}>
                  <img src={email} alt="email" />
                  <p className={styles.info}>info@bakuservice.az</p>
                </div>
                <div className={styles.info_box}>
                  <a href="tel:*991" className={styles.footerPhone}>
                    <img
                      className={styles.phoneIconFooter}
                      src={phone}
                      alt="call"
                    />
                    <p className={styles.headerPhone_num}>*991</p>
                  </a>
                </div>
              </div>
              {/* <div className={styles.locations_section}>
                <div className={styles.location}>
                  <div className={styles.icon_box}>
                    <img src={location} alt="location" />
                  </div>
                  <div className={styles.locate_text}>
                    <p>{translations.digital_repair}</p>
                    <p>Əhməd Rəcəbli 177</p>
                  </div>
                </div>
                <div className={styles.location}>
                  <div className={styles.icon_box}>
                    <img src={location} alt="location" />
                  </div>
                  <div className={styles.locate_text}>
                    <p>{translations.appliance_repair}</p>
                    <p>Əhməd Rəcəbli 177</p>
                  </div>
                </div>
              </div> */}
            </div>
            <ContactFormComponent />
          </div>
          <Adress />
        </div>
      </section>
    </div>
  );
};

export default Contact;
