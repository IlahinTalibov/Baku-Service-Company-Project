import React, { useEffect, useState } from "react";
import FactsCounterSection from "../../components/facts-counter-section/FactsCounterSection";
import AboutImages from "../../components/pages/about/AboutImages";
import ProfessionalService from "../../components/pages/about/ProfessionalService";
import ContactSection from "../../components/shared/Contact/ContactSection";
import about_texts from "../../constants/aboutText";
import styles from "./About.module.scss";
import AboutServices from "./AboutServices/AboutServices";

const About = () => {
  const [about, setAbout] = useState([]);

  const fetchData = async () => {
    try {
      const response = await AboutServices.allAbout();
      setAbout(response.data);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  console.log(about);

  return (
    <div id={styles.about_page}>
      <section className={styles.our_mission}>
        <AboutImages />
        <div className="container">
          <div className={styles.our_mission_box}>
            <p className={styles.text_title}>Tarix</p>
            <div className={styles.our_mission_text}>
              {about_texts.map((text: any, i: number) => {
                return <p key={i}>{text.text}</p>;
              })}
            </div>
          </div>

          <FactsCounterSection />

          <ProfessionalService />
        </div>
      </section>

      <div style={{ marginBottom: 100 }}>
        <ContactSection />
      </div>
    </div>
  );
};

export default About; // Default eksport əlavə edildi
