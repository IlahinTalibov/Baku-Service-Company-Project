import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import styles from "../Vacancies.module.scss";
import VacanciesServices from "../../../../pages/vacancies-sevice/vacanciesService/VacanciesService";

export default function VacancyDetailContent() {
  const { id } = useParams();
  const [description, setDescription] = useState("");

  useEffect(() => {
    const fetchVacancy = async () => {
      try {
        const response = await VacanciesServices.Vacancies({
          vacancies_id: id,
        });
        if (response.status && response.data.length > 0) {
          setDescription(response.data[0].description);
        } else {
          setDescription("Təsvir mövcud deyil");
        }
      } catch (error) {
        setDescription("Xəta baş verdi");
        console.error("Vakansiya çəkilmədi:", error);
      }
    };

    fetchVacancy();
  }, [id]);

  return (
    <div className={styles.vacancy_detail_container}>
      <h1>Vakansiya Təfərrüatı</h1>
      <p dangerouslySetInnerHTML={{ __html: description }} />

      <Link to={`/career/apply/${id}`} className={styles.apply_btn}>
        Müraciət
      </Link>
    </div>
  );
}
