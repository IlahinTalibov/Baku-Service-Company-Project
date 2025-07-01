import React, { useEffect, useState } from "react";
import FactsCounterSection from "../../components/facts-counter-section/FactsCounterSection";
import AboutImages from "../../components/pages/about/AboutImages";
import ProfessionalService from "../../components/pages/about/ProfessionalService";
import ContactSection from "../../components/shared/Contact/ContactSection";
import styles from "./About.module.scss";
import AboutServices from "./AboutServices/AboutServices";
import LoadingComponent from "../../components/LodingComponent/LoadingComponent";

const About = () => {
  const [about, setAbout] = useState<{
    description?: string;
    content?: string;
  }>({});
  const [loading, setLoading] = useState(false);
  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await AboutServices.allAbout();
      setAbout(response.data.data);
      console.log(response.data.data);
    } catch (error) {
      setAbout({});
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return <LoadingComponent bgColor="#fff" />;
  }

  return (
    <div id={styles.about_page}>
      <section className={styles.our_mission}>
        <AboutImages about={about} />
        <div className="container">
          <div className={styles.our_mission_box}>

            <div className={styles.our_mission_text_description}>

              {/* <div
                dangerouslySetInnerHTML={{
                  __html: about.description || "",
                }}
              /> */}
            </div>


            <div className={styles.our_mission_text}>

              <div
                dangerouslySetInnerHTML={{
                  __html: about.content || "",
                }}
              />
            </div>
          </div>
          <FactsCounterSection />
        </div>
      </section>
      <div style={{ marginBottom: 100 }}>
        <ContactSection />
      </div>
    </div>
  );
};

export default About;
