import React, { useState } from "react";
import styles from "../Vacancies.module.scss";

import headerImg from "../../../../assets/images/vacancies/vacansyImage.png";
import VacancyDetailContent from "./VacancyDetailContent";

export default function VacancyDetail() {



  return (
    <section className="container">
      {/* <div className={styles.vacancy_detail_img}>
        <img src={headerImg} />
      </div> */}

      <div style={{ paddingBlock: "20px" }}>
        <VacancyDetailContent />
      </div>
    </section>
  );
}
