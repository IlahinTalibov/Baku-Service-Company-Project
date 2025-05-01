import React, { useEffect, useState } from "react";
import FactsCounterSection from "../../components/facts-counter-section/FactsCounterSection";
import AboutImages from "../../components/pages/about/AboutImages";
import ProfessionalService from "../../components/pages/about/ProfessionalService";
import ContactSection from "../../components/shared/Contact/ContactSection";
import styles from "./About.module.scss";
import AboutServices from "./AboutServices/AboutServices";

const About = () => {
  const [about, setAbout] = useState<{ description?: string; content?: string }>({});

  const fetchData = async () => {
    try {
      const response = await AboutServices.allAbout();
      // console.log("API Response:", response.data.data.description);
      setAbout(response.data.data);
    } catch (error) {
      // console.error("Error fetching data", error);
      setAbout({});
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div id={styles.about_page}>
      <section className={styles.our_mission}>
        <AboutImages about={about} />
        <div className="container">
          <div className={styles.our_mission_box}>
            {/* <p className={styles.text_title}>Tarix</p> */}
            <div className={styles.our_mission_text}>
              {/* `content` HTML olaraq göstərilir */}
              <div
                dangerouslySetInnerHTML={{
                  __html: about.content || "", // HTML-i təhlükəsiz şəkildə göstəririk
                }}
              />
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

export default About;
