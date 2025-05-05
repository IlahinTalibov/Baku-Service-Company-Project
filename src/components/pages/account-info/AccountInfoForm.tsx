import React, { useEffect, useState } from "react";
import style from "./accountInfoComponent.module.scss";
import InputComponent from "../../input/InputComponent";
import PhoneInputComponent from "../../input-phone-component/PhoneInputComponent";
import ProfileServices from "./profileService/ProfileService";
import { AxiosError } from "axios";
import LoadingComponent from "../../LodingComponent/LoadingComponent";
import { Modal } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import SuccessModalMessage from "../../modalMessage/SuccesModalMessage";

interface ProfileData {
  name: string;
  surname: string;
  email: string;
  number: string;
  address: string;
  fin: string;
  new_password: string;
  confirm_password: string;
  number_prefix: string;
  password: string;
}

export default function AccountInfoForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formValues, setFormValues] = useState({
    name: "",
    surname: "",
    email: "",
    number_prefix: "+994", // Keep the + sign
    phoneNumber: "",
    fin: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    address: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    surname: "",
    email: "",
    phoneNumber: "",
    fin: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    address: "",
    general: "",
  });

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      const response = await ProfileServices.ProfileData();

      setFormValues({
        name: response.name || "",
        surname: response.surname || "",
        email: response.email || "",
        phoneNumber: response.number || "",
        fin: response.fin || "",
        number_prefix: `+${response.number_prefix || "994"}`, // Ensure the + sign is included
        address: response.address || "",
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      console.error("Məlumat alınmadı", error);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setErrors(prev => ({
      ...prev,
      [name]: "",
      general: ""
    }));

    setFormValues(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
  const handleSubmit = async () => {
    setErrors({
      name: "",
      surname: "",
      email: "",
      phoneNumber: "",
      fin: "",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
      address: "",
      general: "",
    });

    setIsSubmitting(true);

    // Check if phone number is empty, if so, show error
    if (!formValues.phoneNumber) {
      setErrors(prev => ({
        ...prev,
        phoneNumber: "Telefon nömrəsi tələb olunur."
      }));
      setIsSubmitting(false);
      return;
    }

    try {
      const data: ProfileData = {
        name: formValues.name,
        surname: formValues.surname,
        email: formValues.email,
        number: `${formValues.number_prefix} ${formValues.phoneNumber}`, // Combine prefix with phone number
        address: formValues.address,
        fin: formValues.fin,
        new_password: formValues.newPassword,
        confirm_password: formValues.confirmPassword,
        password: formValues.currentPassword,
        number_prefix: formValues.number_prefix, // Include the number prefix here
      };

      const response = await ProfileServices.UpdateProfile(data);

      if (response.success) {
        SuccessModalMessage({
          message: response.message,
          title: translations.success,
          okText: translations.okay,
        });
      } else {
        const backendErrors = response.errors || {};
        setErrors({
          name: backendErrors.name?.[0] || "",
          surname: backendErrors.surname?.[0] || "",
          email: backendErrors.email?.[0] || "",
          phoneNumber: backendErrors.number?.[0] || "",
          fin: backendErrors.fin?.[0] || "",
          currentPassword: backendErrors.password?.[0] || "",
          newPassword: backendErrors.new_password?.[0] || "",
          confirmPassword: backendErrors.confirm_password?.[0] || "",
          address: backendErrors.address?.[0] || "",
          general: response.message || "",
        });
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        const errorResponse = error.response?.data;

        if (errorResponse?.errors) {
          const backendErrors = errorResponse.errors;
          setErrors({
            name: backendErrors.name?.[0] || "",
            surname: backendErrors.surname?.[0] || "",
            email: backendErrors.email?.[0] || "",
            phoneNumber: backendErrors.number?.[0] || "",
            fin: backendErrors.fin?.[0] || "",
            currentPassword: backendErrors.password?.[0] || "",
            newPassword: backendErrors.new_password?.[0] || "",
            confirmPassword: backendErrors.confirm_password?.[0] || "",
            address: backendErrors.address?.[0] || "",
            general: errorResponse.message || "",
          });
        } else {
          setErrors(prev => ({
            ...prev,
            general: errorResponse?.message || "Xəta baş verdi"
          }));
        }
      } else {
        setErrors(prev => ({
          ...prev,
          general: "Gözlənilməz xəta baş verdi"
        }));
      }
    } finally {
      setIsSubmitting(false);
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
              placeholder="Adınız"
              value={formValues.name}
              onChange={handleInputChange}
              error={errors.name}
            />

            <InputComponent
              label="Soyad"
              type="text"
              name="surname"
              placeholder="Soyadınız"
              value={formValues.surname}
              onChange={handleInputChange}
              error={errors.surname}
            />

            <InputComponent
              label="E-poçt"
              type="email"
              name="email"
              placeholder="example@gmail.com"
              value={formValues.email}
              onChange={handleInputChange}
              error={errors.email}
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
              error={errors.phoneNumber} // error will only be shown if phone number is empty
            />

            <InputComponent
              label="FIN kod"
              type="text"
              name="fin"
              placeholder="FIN kodunuz"
              value={formValues.fin}
              onChange={handleInputChange}
              error={errors.fin}
            />
          </div>

          <div className={style.form_column}>
            <InputComponent
              label="Mövcud şifrə"
              type="password"
              name="currentPassword"
              placeholder="********"
              value={formValues.currentPassword}
              onChange={handleInputChange}
              error={errors.currentPassword}
            />

            <InputComponent
              label="Yeni şifrə"
              type="password"
              name="newPassword"
              placeholder="********"
              value={formValues.newPassword}
              onChange={handleInputChange}
              error={errors.newPassword}
            />

            <InputComponent
              label="Şifrə təsdiqi"
              type="password"
              name="confirmPassword"
              placeholder="********"
              value={formValues.confirmPassword}
              onChange={handleInputChange}
              error={errors.confirmPassword}
            />

            <InputComponent
              label="Ünvan"
              type="text"
              name="address"
              placeholder="Yaşadığınız ünvan"
              value={formValues.address}
              onChange={handleInputChange}
              error={errors.address}
            />

            {errors.general && (
              <div className={style.general_error}>
                <p>{errors.general}</p>
              </div>
            )}

            <button
              className={style.submit_button}
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? <LoadingComponent /> : "Yadda Saxla"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
