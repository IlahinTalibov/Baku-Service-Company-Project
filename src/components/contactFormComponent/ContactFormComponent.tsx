import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Button from "../shared/Button/MainButton";
import styles from "./contactFormComponent.module.scss";
import ContactServices from "../../pages/contact/ContactServices/ContactServices";
import InputComponent from "../input/InputComponent";
import PhoneInputComponent from "../input-phone-component/PhoneInputComponent";
import { Modal } from "antd";
import { AppDispatch, RootState } from "../../redux/store"; // RootState tipini import edin
import { fetchUserData } from "../../redux/Slices/userSlice";
import SuccessModalMessage from "../modalMessage/SuccesModalMessage";
interface FormData {
  full_name: string;
  number_prefix: string;
  number: string;
  email: string;
  text: string;
}

interface ErrorMessages {
  name: string;
  surname: string;
  email: string;
  number: string;
  message: string;
  number_prefix: string;
}

function ContactFormComponent() {
  // Redux-dan istifadəçi məlumatlarını oxuyuruq
  const dispatch = useDispatch<AppDispatch>();  // `AppDispatch` tipini əlavə edirik
  const userData = useSelector((state: RootState) => state.user.userData);

  useEffect(() => {
    dispatch(fetchUserData());  // `fetchUserData` action-u ilə məlumatları çəkmək
  }, [dispatch]);

  console.log("userDataaaa", userData);
  const [formData, setFormData] = useState({
    name: userData?.name || "",
    surname: userData?.surname || "",
    email: userData?.email || "",
    number_prefix:  "994",
    number: userData?.number || "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>("");
  const [errorMessages, setErrorMessages] = useState<ErrorMessages>({
    name: "",
    surname: "",
    email: "",
    number: "",
    message: "",
    number_prefix: "",
  });

  useEffect(() => {
    if (userData) {
      setFormData(prev => ({
        ...prev,
        name: userData.name || prev.name,
        surname: userData.surname || prev.surname,
        email: userData.email || prev.email,
        number_prefix: userData.number_prefix || prev.number_prefix,
        number: userData.number || prev.number
      }));
    }
  }, [userData]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Ad ve Soyad için yazmaya başlandıkça hata mesajını sıfırlıyoruz
    if (name === "name" || name === "surname") {
      setErrorMessages((prev: ErrorMessages) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setErrorMessages({
      name: "",
      surname: "",
      email: "",
      number: "",
      message: "",
      number_prefix: "",
    });

    // Ad ve Soyad kontrolü: Eğer boşsa hata mesajı göster
    if (!formData.name) {
      setErrorMessages((prev: ErrorMessages) => ({
        ...prev,
        name: "Ad sahəsi mütləq doldurulmalıdır",
      }));
      return;
    }

    if (!formData.surname) {
      setErrorMessages((prev: ErrorMessages) => ({
        ...prev,
        surname: "Soyad sahəsi mütləq doldurulmalıdır",
      }));
      return;
    }

    try {
      const postData: FormData = {
        full_name: `${formData.name} ${formData.surname}`,
        number_prefix: formData.number_prefix,
        number: formData.number,
        email: formData.email,
        text: formData.message,
      };

      const response = await ContactServices.PostContact(postData);

      if (response.status === 200) {
        SuccessModalMessage({
          message: "Mesajınız uğurla göndərildi",
          title: translations.success,
          okText: translations.okay,
        });
        setFormData({
          name: "",
          surname: "",
          email: "",
          number_prefix: "994",
          number: "",
          message: "",
        });
      } else {
        setError("Bir xəta baş verdi, zəhmət olmasa yenidən cəhd edin.");
      }
    } catch (error: any) {
      setError("Bir xəta baş verdi, zəhmət olmasa yenidən cəhd edin.");

      if (error.response && error.response.status === 422) {
        const backendErrors = error.response.data.errors;
        setErrorMessages({
          name: backendErrors.full_name ? backendErrors.full_name[0] : "",
          surname: backendErrors.surname ? backendErrors.surname[0] : "",
          email: backendErrors.email ? backendErrors.email[0] : "",
          number: backendErrors.number ? backendErrors.number[0] : "",
          message: backendErrors.text ? backendErrors.text[0] : "",
          number_prefix: backendErrors.number_prefix
            ? backendErrors.number_prefix[0]
            : "",
        });
      }
    }
  };
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };



  return (
    <div className={styles.contact_form}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div
          className={`${styles.input_control} ${styles.name_surname_container}`}
        >
          <InputComponent
            label="Ad"
            type="text"
            name="name"
            placeholder=""
            value={formData.name}
            onChange={handleChange}
            error={errorMessages.name}
          />

          <InputComponent
            label="Soyad"
            type="text"
            name="surname"
            placeholder=""
            value={formData.surname}
            onChange={handleChange}
            error={errorMessages.surname}
          />
        </div>

        <div className={styles.input_control}>
          <InputComponent
            label="E-posta"
            type="email"
            name="email"
            placeholder=""
            value={formData.email}
            onChange={handleChange}
            error={errorMessages.email}
          />
        </div>

        <div className={styles.input_control}>
          <PhoneInputComponent
            label="Telefon Numarası"
            id="phone"
            name="number"
            placeholder="00 000 00 00"
            value={formData.number}
            onChange={handleChange}
            selectedCode={formData.number_prefix}
            onCodeChange={handleInputChange}
            error={errorMessages.number_prefix || errorMessages.number}
          />
        </div>

        <div>
          <div className={styles.input_control}>
            <textarea
              name="message"
              placeholder="Mesaj"
              value={formData.message}
              onChange={handleChange}
            />
          </div>
          {error ? (
            <p
              className={`${styles.errorMessage} ${error ? styles.visible : styles.hidden
                }`}
            >
              {error}
            </p>
          ) : (
            <p style={{ visibility: "hidden" }}>em</p>
          )}
        </div>

        <div className={styles.send_button}>
          <Button
            className={styles.send_btn}
            text={isSubmitting ? "Gönderiliyor..." : "Gönder"}
            disabled={isSubmitting}
            type="submit"
          />
        </div>
      </form>
    </div>
  );
}

export default ContactFormComponent;