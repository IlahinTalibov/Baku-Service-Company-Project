import Button from "../Button/MainButton";
import styles from "./ContactSection.module.scss";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { useEffect, useState } from "react";
import PagesServices from "../../../pages/Pages/PagesServices";



const ContactSection = () => {
  const navigate = useNavigate();
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage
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
        setContact(data);
      } catch (error) {
        console.error("Failed to fetch contact:", error);
      }
    };

    fetchContact();
  }, [selectedLanguage]);

  // 🔑 Əgər contact yoxdur → heç nə göstərmə
  if (!contact) return null;

  return (
    <section id={styles.contact_section}>
      <div className={styles.background_image}>
        {contact.image && <img src={contact.image} alt="background" />}
        <div className={styles.gradient}></div>
        <div className="container">
          <div className={styles.contact_section}>
            <div className={styles.contact_section_content}>
              <h1 className={styles.contact_title}>{contact.name}</h1>
              <div className={styles.contact_info}>
                <div
                  className={styles.contact_text}
                  dangerouslySetInnerHTML={{ __html: contact.text || "" }}
                />
              </div>
              <div className={styles.contact_button}>
                <Button
                  onClick={() => navigate("/contact")}
                  className={styles.contact_btn}
                  text={translations.contact_us}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

