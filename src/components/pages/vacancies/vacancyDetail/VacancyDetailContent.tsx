import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import styles from "../Vacancies.module.scss";
import VacanciesServices from "../../../../pages/vacancies-sevice/vacanciesService/VacanciesService";
import LoadingComponent from "../../../LodingComponent/LoadingComponent";
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";

export default function VacancyDetailContent() {
  const { id } = useParams();
  const [description, setDescription] = useState("");
  const [title, setTitle] = useState("");
  const [img, setImg] = useState("");
  const [loading, setLoading] = useState(true);
  const translations = useSelector(
    (state: RootState) => state.translations?.data
  );

  useEffect(() => {
    const fetchVacancyDetail = async () => {
      if (!id) {
        setDescription("Vakansiya tapılmadı");
        setLoading(false);
        return;
      }
      try {
        const response = await VacanciesServices.VacancyDetail(id);

        if (response.status && response.data) {
          setDescription(response.data.description);
          setTitle(response.data.title);
          setImg(response.data.image);
        } else {
          setDescription("Təsvir mövcud deyil");
        }
        setLoading(false);
      } catch (error) {
        setDescription("Xəta baş verdi");
        setLoading(false);
      }
    };

    fetchVacancyDetail();
  }, [id]);

  if (loading) {
    return <LoadingComponent bgColor={"#fff"} />;
  }

  return (
    <>
      <div className={styles.vacancy_detail_img}>
        <img src={img} alt={title || "Vakansiya Şəkili"} />
      </div>

      <div className={styles.vacancy_detail_container}>
        <h1 dangerouslySetInnerHTML={{ __html: title }} />

        <p dangerouslySetInnerHTML={{ __html: description }} />

        <Link to={`/career/apply/${id}`} className={styles.apply_btn}>
          {translations?.apply}
        </Link>
      </div>
    </>
  );
}
