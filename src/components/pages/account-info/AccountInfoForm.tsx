import React, { useEffect, useState } from "react";
import style from "./accountInfoComponent.module.scss";
import InputComponent from "../../input/InputComponent";
import PhoneInputComponent from "../../input-phone-component/PhoneInputComponent";
import ProfileServices from "./profileService/ProfileService";
import { Modal } from "antd"; // Ant Design Modal'ı import et
import { AxiosError } from "axios";

// ProfileData interface-inin burada təyin edilməsi
interface ProfileData {
  name: string;
  surname: string;
  email: string;
  number: string;
  address: string;
  fin: string;
  // current_password: string;
  new_password: string;
  confirm_password: string;
  number_prefix: string;
  password: string;  // `password` əlavə etdik
}

export default function AccountInfoForm() {
  const [profileData, setProfileData] = useState<ProfileData | null>(null);  // type added
  const [profileDataLoading, setProfileDataLoading] = useState<boolean>(true);
  const [formValues, setFormValues] = useState({
    name: "",
    surname: "",
    email: "",
    number_prefix: "",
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
      setProfileData(response);  // Now response is typed as ProfileData
      console.log(response)
      // Set form values from the response data
      setFormValues((prevValues) => ({
        ...prevValues,
        name: response.name || prevValues.name,
        surname: response.surname || prevValues.surname,
        email: response.email || prevValues.email,
        phoneNumber: response.number || prevValues.phoneNumber,
        fin: response.fin || prevValues.fin,
        number_prefix: `+${response.number_prefix || ""}` || prevValues.number_prefix,
        address: response.address || prevValues.address,
      }));
    } catch (error) {
      console.error("Məlumat alınmadı", error);
      setProfileData(null);  // if error occurs, reset profile data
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

    if (newPassword !== confirmPassword) {
      showErrorModal("Yeni şifrə və şifrə təsdiqi eyni olmalıdır.");
      return;
    }

    const profileData: ProfileData = {
      name: formValues.name,
      surname: formValues.surname,
      email: formValues.email,
      number: formValues.phoneNumber,
      address: formValues.address,
      fin: formValues.fin,
      // current_password: formValues.currentPassword,
      new_password: formValues.newPassword,
      confirm_password: formValues.confirmPassword,
      // phone_prefix: formValues.number_prefix,
      number_prefix: formValues.number_prefix,
      password: formValues.currentPassword,
    };

    try {
      console.log("profileData", profileData)
      const response = await ProfileServices.UpdateProfile(profileData);
      console.log(response)

      if (response.success) {
        // alert(response.message);
        showSuccessModal(response.message)
      } else {
        console.log(response.message)
        showErrorModal(response.message);

        // alert("Şəxsi məlumatları dəyişdirmək mümkün olmadı: " + response.message);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        showErrorModal(error?.response?.data?.message || "Xəta baş verdi");
      } else {
        // Eğer err başka bir türse, genel hata mesajı ver
        showErrorModal("Xəta baş verdi");
      }
    }
  };

  const showErrorModal = (message: string) => {
    Modal.error({
      title: "Xəta",
      content: message,
      onOk() { },
    });

  };
  const showSuccessModal = (message: string) => {
    Modal.success({
      title: "Uğurlu",
      content: message,
      onOk() { },
    });

  };


  return (
    <div className={style.account_info_container}>
      <p className={style.title}>Şəxsi məlumatlar</p>

      <div className={style.form_container}>
        <div className={style.form_content}>
          <div className={style.form_column}>
            <InputComponent
              label="Ad və Soyadiniz"
              type="text"
              name="name"
              placeholder="example"
              value={formValues.name}
              onChange={handleInputChange}
            />

            {/* <InputComponent
              label="Soyad"
              type="text"
              name="surname"
              placeholder="example"
              value={formValues.surname}
              onChange={handleInputChange}
            /> */}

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
              name="phoneNumber"
              placeholder="00 000 00 00"
              value={formValues.phoneNumber}
              onChange={handleInputChange}
              selectedCode={formValues.number_prefix}
              onCodeChange={handleInputChange}
            />

            <InputComponent
              label="Şəxsiyyət vəsiqəsinin fin kodu"
              type="text"
              name="fin"
              placeholder="Fin kod"
              value={formValues.fin}
              onChange={handleInputChange}
              // maxLength={7}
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
