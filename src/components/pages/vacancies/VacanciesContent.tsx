import React, { useEffect, useState } from "react";
import styles from "./Vacancies.module.scss";
import arrow_right from "../../../assets/images/product-detail/ArrowRight.svg";
import { useNavigate } from "react-router-dom";
import VacanciesServices from "../../../pages/vacancies-sevice/vacanciesService/VacanciesService";

export default function VacanciesContent() {
  const navigate = useNavigate();
  const [vacancies, setVacancies] = useState<any[]>([]);

  useEffect(() => {
    const fetchVacancies = async () => {
      try {
        const response = await VacanciesServices.Vacancies();
        if (response.status) {
          setVacancies(response.data);
        }
      } catch (error) {
        console.error("Vakansiyalar çəkilmədi:", error);
      }
    };

    fetchVacancies();
  }, []);

  const handleNavigateToDetail = (vacancy: {
    id: string;
    description: string;
  }) => {
    navigate(`/career/detail/${vacancy.id}`, {
      state: { description: vacancy.description },
    });
  };

  return (
    <div className={styles.content_container}

    >
      <div className={styles.content_header}>
        <h1>Hazırda aktiv vakansiyalar</h1>

        <span>
          Bizim mehriban müştəri dəstəyi komandamız istənilən problemdə kömək
          etməyə hazırdır! Kiçik və böyük məişət əşyalarıyla bağlı texniki
          dəstəyə ehtiyacınız varsa, bizə məlumat verməyiniz kifayədir.
        </span>
      </div>

      <div className={styles.job_list}>
        {vacancies?.map((vacancy) => (
          <div
            onClick={() => handleNavigateToDetail(vacancy)}
            key={vacancy.id} className={styles.job_item}>
            <p className={styles.job_title}>{vacancy.title}</p>
            <p className={styles.job_duration}>Tam gün</p>

            <button
              className={styles.arrow_btn}
              onClick={() => handleNavigateToDetail(vacancy)}
            >
              <img src={arrow_right} alt="arrow" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
