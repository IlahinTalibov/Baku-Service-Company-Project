import React, { useState } from "react";
import styles from "../Vacancies.module.scss";
import InputComponent from "../../../input/InputComponent";
import PhoneInputComponent from "../../../input-phone-component/PhoneInputComponent";
import CloseIcon from "../../../../assets/images/login/CloseButton.png";
import PaperClip from "../../../../assets/images/vacancies/paperclip.svg";
import ModalComponent from "../../../ui/modal-component/ModalComponent";
import SuccessIcon from "../../../../assets/images/vacancies/SuccessIcon.svg";
import { Link, useParams } from "react-router-dom";
import VacanciesServices from "../../../../pages/vacancies-sevice/vacanciesService/VacanciesService";
import { IVacanci } from "../../../../pages/vacancies-sevice/type/Type";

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

  console.log(formValues, "form values");

  return (
    <ModalComponent title={applyComplate ? "" : "Məlumatları əlavə et"}>
      {!applyComplate ? (
        <div className={styles.apply_form_container}>
          <InputComponent
            label="Ad"
            type="text"
            name="name"
            placeholder="example"
            value={formValues.name}
            onChange={handleInputChange}
          />

          <InputComponent
            label="Soyad"
            type="text"
            name="surname"
            placeholder="example"
            value={formValues.surname}
            onChange={handleInputChange}
          />

          <InputComponent
            label="E-poçt"
            type="email"
            name="email"
            placeholder="example@gmail.com"
            value={formValues.email}
            onChange={handleInputChange}
          />

          <PhoneInputComponent
            label="Nömrə"
            id="phone"
            name="phone"
            placeholder="00 000 00 00"
            value={formValues.phone}
            onChange={handleInputChange}
            selectedCode={formValues.phone_prefix}
            onCodeChange={handleInputChange}
          />

          <div className={styles.custom_file_upload}>
            <span>CV</span>

            <label>
              <input
                id="file-upload"
                type="file"
                onChange={handleFileChange}
              />
              CV əlavə et
              <img src={PaperClip} />
            </label>
          </div>

          <button
            className={styles.apply_btn}
            style={{ alignSelf: "normal" }}
            onClick={handleAddToWishlist}
            disabled={loading}
          >
            Təsdiqlə
          </button>
        </div>
      ) : (
        <div className={styles.apply_complate_container}>
          <img src={SuccessIcon} />

          <div className={styles.text_container}>
            <h2>Müracətiniz uğurla tamamlandı.</h2>

            <p>Baku Servis Company-nı seçdiyiniz üçün təşəkkür edirik!</p>
          </div>

          <Link
            to={"/"}
            className={styles.apply_btn}
            style={{ alignSelf: "normal" }}
          >
            Ana səhifəyə qayıt
          </Link>
        </div>
      )}
    </ModalComponent>
  );
};

export default VacancyApplyComponent;
