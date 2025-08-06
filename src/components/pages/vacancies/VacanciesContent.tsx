import React, { useEffect, useState } from "react";
import styles from "./Vacancies.module.scss";
import arrow_right from "../../../assets/images/product-detail/ArrowRight.svg";
import { useNavigate } from "react-router-dom";
import VacanciesServices from "../../../pages/vacancies-sevice/vacanciesService/VacanciesService";
import { RootState } from "../../../redux/store";
import { useSelector } from "react-redux";
import LoadingComponent from "../../LodingComponent/LoadingComponent";

export default function VacanciesContent() {
  const navigate = useNavigate();
  const [vacancies, setVacancies] = useState<any[]>([]);
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage?.code
  );
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    const fetchVacancies = async () => {
      try {
        const response = await VacanciesServices.Vacancies();
        if (response.status) {
          setVacancies(response.data);
        }
      } catch (error) {
        console.error("Vakansiyalar çəkilmədi:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVacancies();
  }, [selectedLanguage]);

  const handleNavigateToDetail = (vacancy: {
    id: string;
    description: string;
  }) => {
    navigate(`/career/detail/${vacancy.id}`, {
      state: { description: vacancy.description },
    });
  };
  if (loading) {
    return <LoadingComponent bgColor="#fff" />;
  }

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
        {vacancies?.map((vacancy) => (
          <div
            onClick={() => handleNavigateToDetail(vacancy)}
            key={vacancy.id}
            className={styles.job_item}
          >
            <p className={styles.job_title}>{vacancy.title}</p>
            <p className={styles.job_duration}>
              {vacancy.work_type ? vacancy.work_type : null}
            </p>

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
