import React, { useState } from "react";
import styles from "../Vacancies.module.scss";
import InputComponent from "../../../input/InputComponent";
import PhoneInputComponent from "../../../input-phone-component/PhoneInputComponent";
import PaperClip from "../../../../assets/images/vacancies/paperclip.svg";
import ModalComponent from "../../../ui/modal-component/ModalComponent";
import SuccessIcon from "../../../../assets/images/vacancies/SuccessIcon.svg";
import { Link } from "react-router-dom";

export default function VacancyApplyComponent() {
  const [applyComplate, setApplyComplate] = useState(false);
  const [formValues, setFormValues] = useState({
    name: "",
    surname: "",
    email: "",
    phoneIndex: "",
    phoneNumber: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (e.target instanceof HTMLSelectElement) {
      setFormValues((prevValues) => ({
        ...prevValues,
        [name]: value,
      }));
    } else {
      setFormValues((prevValues) => ({
        ...prevValues,
        [name]: value,
      }));
    }
  };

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
            value={formValues.phoneNumber}
            onChange={handleInputChange}
            countryCodes={["+994", "+90", "+1", "+44"]}
            selectedCode={formValues.phoneIndex}
            onCodeChange={handleInputChange}
          />

          <div className={styles.custom_file_upload}>
            <span>CV</span>

            <label>
              <input id="file-upload" type="file" />
              CV əlavə et
              <img src={PaperClip} alt=""/>
            </label>
          </div>

          <button
            className={styles.apply_btn}
            style={{ alignSelf: "normal" }}
            onClick={() => setApplyComplate(true)}
          >
            Təsdiqlə
          </button>
        </div>
      ) : (
        <div className={styles.apply_complate_container}>
          <img src={SuccessIcon} alt=""/>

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
}
