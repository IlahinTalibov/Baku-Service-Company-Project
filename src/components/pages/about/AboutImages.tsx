import React from "react";
import styles from "./aboutComponent.module.scss";

import img1 from "../../../assets/images/vacancies/vacancies1.png";
import img2 from "../../../assets/images/vacancies/vacancies2.png";
import img3 from "../../../assets/images/vacancies/vacancies3.png";
import img4 from "../../../assets/images/vacancies/vacancies4.png";
import img5 from "../../../assets/images/vacancies/vacancies5.png";
import img6 from "../../../assets/images/vacancies/vacancies6.png";

export default function AboutImages() {
  return (
    <div className={styles.about_hero_container}>
      <div className={styles.images_container}>
        <div className={styles.three_images}>
          <div className={styles.two_images}>
            <div className={styles.image}>
              <img src={img1} alt="Team working on table" />
            </div>
            <div className={styles.image}>
              <img src={img2} alt="Team looking at a laptop" />
            </div>
          </div>

          <div className={styles.image}>
            <img src={img3} alt="Discussion around paper" />
          </div>
        </div>

        <div className={styles.three_images}>
          <div className={styles.two_images}>
            <div className={styles.image}>
              <img src={img4} alt="Meeting with people standing" />
            </div>
            <div className={styles.image}>
              <img src={img5} alt="Laptop presentation" />
            </div>
          </div>
          <div className={styles.image}>
            <img src={img6} alt="Whiteboard brainstorming" />
          </div>
        </div>
      </div>

      <div className={styles.about_images_mobile}>
        <div className={styles.image}>
          <img src={img6} alt="Whiteboard brainstorming" />
        </div>

        <div className={styles.two_images}>
          <div className={styles.image}>
            <img src={img1} alt="Team working on table" />
          </div>
          <div className={styles.image}>
            <img src={img2} alt="Team looking at a laptop" />
          </div>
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
  );
}
