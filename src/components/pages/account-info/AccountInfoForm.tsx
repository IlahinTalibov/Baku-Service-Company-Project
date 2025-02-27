import React, { useState } from "react";
import style from "./accountInfoComponent.module.scss";
import InputComponent from "../../input/InputComponent";
import PhoneInputComponent from "../../input-phone-component/PhoneInputComponent";

export default function AccountInfoForm() {
  const [formValues, setFormValues] = useState({
    name: "",
    surname: "",
    email: "",
    phoneIndex: "",
    phoneNumber: "",
    finNumber: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    address: "",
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

  const handleSubmit = () => {
    console.log(formValues, ">>>");
  };

  return (
    <div className={style.account_info_container}>
      <p className={style.title}>Şəxsi məlumatlar</p>

      <div className={style.form_container}>
        <div className={style.form_content}>
          <div className={style.form_column}>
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

            <InputComponent
              label="Şəxsiyyət vəsiqəsinin fin kodu"
              type="text"
              name="finNumber"
              placeholder="34HPLK"
              value={formValues.finNumber}
              onChange={handleInputChange}
            />
          </div>

          <div className={style.form_column}>
            <InputComponent
              label="Mövcud şifrə"
              type="password"
              name="currentPassword"
              placeholder="*********"
              value={formValues.currentPassword}
              onChange={handleInputChange}
            />

            <InputComponent
              label="Yeni şifrə"
              type="password"
              name="newPassword"
              placeholder="*********"
              value={formValues.newPassword}
              onChange={handleInputChange}
            />

            <InputComponent
              label="Şifrə təsdiqi"
              type="password"
              name="confirmPassword"
              placeholder="****"
              value={formValues.confirmPassword}
              onChange={handleInputChange}
            />

            <InputComponent
              label="Ünvan"
              type="text"
              name="address"
              placeholder="Bakı şəhəri"
              value={formValues.address}
              onChange={handleInputChange}
            />

            <button className={style.submit_button} onClick={handleSubmit}>
              Təsdiqlə
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
