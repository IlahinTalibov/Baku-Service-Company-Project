import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import styles from "../Vacancies.module.scss";
import VacanciesServices from "../../../../pages/vacancies-sevice/vacanciesService/VacanciesService";

export default function VacancyDetailContent() {
  const { id } = useParams();  // Parametri alırıq
  const [description, setDescription] = useState("");
  const [title, setTitle] = useState("");
  const [img, setImg] = useState("");

  useEffect(() => {
    const fetchVacancyDetail = async () => {
      if (!id) {
        console.error("Vacancy ID not found");
        setDescription("Vakansiya tapılmadı");
        return;
      }
      try {
        const response = await VacanciesServices.VacancyDetail(id); // Burada id parametri birbaşa göndəririk

        if (response.status && response.data) {
          setDescription(response.data.description);
          setTitle(response.data.title);
          setImg(response.data.image);
          console.log('Vacancy Detail Title:', response.data.title); // Title düzgün gəlir
          console.log('Vacancy Detail Image URL:', response.data.image);
        } else {
          setDescription("Təsvir mövcud deyil");
        }
      } catch (error) {
        setDescription("Xəta baş verdi");
        console.error("Vakansiya detalları çəkilmədi:", error);
      }
    };

    fetchVacancyDetail();
  }, []);

  return (
    <>
      <div className={styles.vacancy_detail_img}>
        <img src={img} alt={title || "Vakansiya Şəkili"} />
      </div>

      <div className={styles.vacancy_detail_container}>
        <h1 dangerouslySetInnerHTML={{ __html: title }} />

        <p dangerouslySetInnerHTML={{ __html: description }} />

        <Link to={`/career/apply/${id}`} className={styles.apply_btn}>
          Müraciət
        </Link>
      </div>
    </>
  );
}
