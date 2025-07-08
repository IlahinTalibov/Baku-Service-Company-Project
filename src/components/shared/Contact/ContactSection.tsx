import Button from "../Button/MainButton";
import styles from "./ContactSection.module.scss";
import contact_bg from "../../../assets/images/contact-section/contact_section_background.png";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import BcgImg from "../../../assets/images/contact-section/WhatsApp Image 2025-07-01 at 12.11.31_2ae43c94.jpg"
import { useEffect, useState } from "react";
import PagesServices from "../../../pages/Pages/PagesServices";
const ContactSection = () => {
  const navigate = useNavigate();
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );


  const [contact, setContact] = useState<{
    name?: string;
    text?: string;
    vip_offer?: string;
    image?: string;
  } | null>(null);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const response = await PagesServices.Pages("59");
        const data = response.data;
        if (Array.isArray(data) && data.length > 0) {
          setContact(data[0]);
        }
      } catch (error) {
      }
    };

    fetchContact();
  }, []);
  return (
    <section id={styles.contact_section}>
      <div className={styles.background_image}>
        {/* <img src={BcgImg} alt="" /> */}
        {contact?.image && <img src={contact.image} alt="background" />}
        <div className={styles.gradient}></div>
        <div className="container">
          <div className={styles.contact_section}>
            <div className={styles.contact_section_content}>
              <h1 className={styles.contact_title}>
                {/* {translations.contact_us} */}
                {contact?.name}
              </h1>

              <div className={styles.contact_info}>

                <div
                  className={styles.contact_text}
                  dangerouslySetInnerHTML={{ __html: contact?.text || "" }}
                ></div>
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
