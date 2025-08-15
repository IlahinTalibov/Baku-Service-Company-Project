import React, { useState } from "react";
import styles from "../Vacancies.module.scss";
import InputComponent from "../../../input/InputComponent";
import PhoneInputComponent from "../../../input-phone-component/PhoneInputComponent";
import PaperClip from "../../../../assets/images/vacancies/paperclip.svg";
import ModalComponent from "../../../ui/modal-component/ModalComponent";
import SuccessIcon from "../../../../assets/images/vacancies/SuccessIcon.svg";
import { Link, useParams } from "react-router-dom";
import VacanciesServices from "../../../../pages/vacancies-sevice/vacanciesService/VacanciesService";
import { IVacanci } from "../../../../pages/vacancies-sevice/type/Type";
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";

const VacancyApplyComponent: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const [applyComplate, setApplyComplate] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState<IVacanci>({
    name: "",
    surname: "",
    email: "",
    phone_prefix: "+1",
    phone: "",
    cv: "",
  });

  const translations = useSelector(
    (state: RootState) => state.translations?.data
  );
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormValues((prevValues) => ({
          ...prevValues,
          cv: base64String,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddToWishlist = async (event: React.MouseEvent) => {
    setLoading(true);
    try {
      const response = await VacanciesServices.PostVacancies(formValues, id);
      console.log(response, "result fis list");
      setApplyComplate(true);
    } catch (error) {
      console.error("Post işlemi sırasında hata:", error);
      setApplyComplate(false);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
    console.log(name, value);
  };

  return (
    <ModalComponent title={applyComplate ? "" : translations?.add_data}>
      {!applyComplate ? (
        <div className={styles.apply_form_container}>
          <InputComponent
            label={translations?.name}
            type="text"
            name="name"
            placeholder=""
            value={formValues.name}
            onChange={handleInputChange}
          />

          <InputComponent
            label={translations?.surname}
            type="text"
            name="surname"
            placeholder="example"
            value={formValues.surname}
            onChange={handleInputChange}
          />

          <InputComponent
            label={translations?.email}
            type="email"
            name="email"
            placeholder=""
            value={formValues.email}
            onChange={handleInputChange}
          />

          <PhoneInputComponent
            label={translations?.phone_number}
            id="phone"
            name="phone"
            placeholder=""
            value={formValues.phone}
            onChange={handleInputChange}
            selectedCode={formValues.phone_prefix}
            onCodeChange={handleInputChange}
          />

          <div className={styles.custom_file_upload}>
            <span>{translations?.resume}</span>

            <label>
              <input id="file-upload" type="file" onChange={handleFileChange} />
              {translations?.add_cv}
              <img src={PaperClip} alt="paper" />
            </label>
          </div>

          <button
            className={styles.apply_btn}
            style={{ alignSelf: "normal" }}
            onClick={handleAddToWishlist}
            disabled={loading}
          >
            {translations?.confirm}
          </button>
        </div>
      ) : (
        <div className={styles.apply_complate_container}>
          <img src={SuccessIcon} alt="success" />

          <div className={styles.text_container}>
            <h2>{translations?.request_success}</h2>

            <p>{translations?.thanks_chosing_us}</p>
          </div>

          <Link
            to={"/"}
            className={styles.apply_btn}
            style={{ alignSelf: "normal" }}
          >
            {translations?.back_home}
          </Link>
        </div>
      )}
    </ModalComponent>
  );
};

export default VacancyApplyComponent;
