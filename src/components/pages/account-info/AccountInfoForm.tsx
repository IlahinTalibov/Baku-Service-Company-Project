import React, { useEffect, useState } from "react";
import style from "./accountInfoComponent.module.scss";
import InputComponent from "../../input/InputComponent";
import PhoneInputComponent from "../../input-phone-component/PhoneInputComponent";
import ProfileServices from "./profileService/ProfileService";

export default function AccountInfoForm() {
  const [profileData, setProfileData] = useState<any>({});
  const [profileDataLoading, setProfileDataLoading] = useState<boolean>(true);
  const [formValues, setFormValues] = useState({
    name: "",
    surname: "",
    email: "",
    phoneIndex: "",
    phoneNumber: "",
    fin: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    address: "",
  });

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      const response = await ProfileServices.ProfileData();
      setProfileData(response.name);
      console.log(response)

      setFormValues((prevValues) => ({
        ...prevValues,
        name: response.name || prevValues.name,
        surname: response.surname || prevValues.surname,
        email: response.email || prevValues.email,
        phoneNumber: response.number || prevValues.phoneNumber,
        fin: response.fin || prevValues.fin,
        phoneIndex: `+${response.number_prefix.toString()}` || prevValues.phoneIndex,
        address: response.address || prevValues.address,
      }));
    } catch (error) {
      console.error("Məlumat alınmadı", error);
      setProfileData({});
    } finally {
      setProfileDataLoading(false);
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
  };

  const handleSubmit = async () => {
    const { currentPassword, newPassword, confirmPassword } = formValues;
    console.log(formValues)
    // Yeni şifre ile şifre onayının eşleştiğinden emin olalım
    if (newPassword !== confirmPassword) {
      alert("Yeni şifrə və şifrə təsdiqi eyni olmalıdır.");
      return;
    }

    try {
      const response = await ProfileServices.ChangePassword({
        new_password: newPassword,
        confirm_new_password: confirmPassword,
        email: formValues.email, 
      });

      if (response.success) {
        alert("Şifrə dəyişdirildi!");
      } else {
        alert("Şifrəni dəyişdirmək mümkün olmadı.");
      }
    } catch (error) {
      console.error("Şifrəni dəyişdirməkdə səhv baş verdi:", error);
      alert("Bir hata oluştu, lütfen tekrar deneyin.");
    }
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
              selectedCode={formValues.phoneIndex}
              onCodeChange={handleInputChange}
            />

            <InputComponent
              label="Şəxsiyyət vəsiqəsinin fin kodu"
              type="text"
              name="finNumber"
              placeholder="34HPLK"
              value={formValues.fin}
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
