import React from "react";
import styles from "./Vacancies.module.scss";
import arrow_right from "../../../assets/images/product-detail/ArrowRight.svg";
import { useNavigate } from "react-router-dom";

export default function VacanciesContent() {
  const navigate = useNavigate();

  const handleNavigateToDetail = () => {
    navigate("/career/detail");
  };

  return (
    <div className={styles.content_container}>
      <div className={styles.content_header}>
        <h1>Hazırda aktiv vakansiyalar</h1>

        <span>
          Bizim mehriban müştəri dəstəyi komandamız istənilən problemdə kömək
          etməyə hazırdır! Kiçik və böyük məişət əşyalarıyla bağlı texniki
          dəstəyə ehtiyacınız varsa, bizə məlumat verməyiniz kifayədir.
        </span>
      </div>

      <div className={styles.job_list}>
        {[...Array(4)].map((_, index) => (
          <div key={index} className={styles.job_item}>
            <p className={styles.job_title}>Müştəri xidmətləri üzrə operator</p>

            <p className={styles.job_duration}>Tam gün</p>

            <button
              className={styles.arrow_btn}
              onClick={handleNavigateToDetail}
            >
              <img src={arrow_right} alt=""/>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
