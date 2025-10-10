import styles from "./Contact.module.scss";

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
            <Adress />
            <ContactFormComponent />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
