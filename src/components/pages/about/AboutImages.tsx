import React from "react";
import styles from "./aboutComponent.module.scss";
interface AboutImagesProps {
  about: {
    description?: string;
    content?: string;
    images?: string[];
  };
}

const AboutImages: React.FC<AboutImagesProps> = ({ about }) => {
  return (
    <div className={styles.about_hero_container}>
      <div className="container">
        <div className={styles.images_container}>
          <div className={styles.three_images}>
            <div className={styles.two_images}>
              {/* Dinamik olarak resimleri alıyoruz ve sırasıyla gösteriyoruz */}
              {about.images &&
                about.images.slice(0, 2).map((image, index) => (
                  <div key={index} className={styles.image}>
                    <img src={image} alt={` ${index + 1}`} />
                  </div>
                ))}
            </div>

            <div className={styles.image}>
              <img src={about.images ? about.images[2] : ""} alt=" 3" />
            </div>
          </div>

          <div className={styles.three_images}>
            <div className={styles.two_images}>
              {about.images &&
                about.images.slice(3, 5).map((image, index) => (
                  <div key={index + 3} className={styles.image}>
                    <img src={image} alt={` ${index + 4}`} />
                  </div>
                ))}
            </div>
            <div className={styles.image}>
              <img src={about.images ? about.images[5] : ""} alt=" 6" />
            </div>
          </div>
        </div>

        <div className={styles.about_images_mobile}>
          <div className={styles.image}>
            <img src={about.images ? about.images[5] : ""} alt="Mobile" />
          </div>

          <div className={styles.two_images}>
            {about.images &&
              about.images.slice(0, 2).map((image, index) => (
                <div key={index} className={styles.image}>
                  <img src={image} alt={`Mobile ${index + 1}`} />
                </div>
              ))}
          </div>
        </div>

        <div className={styles.text_container}>
          <h2>Haqqımızda</h2>
          <p>
            1995-ci ildən öz fəaliyyətinə başlayan BAKU SERVICE COMPANY şirkəti
            artıq 23 ildən çoxdur ki, müştərilərin xidmətindədir.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutImages;
