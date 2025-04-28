import { useState } from "react";
import { useDispatch } from "react-redux";
import { setIsLogin, setIsRegister, setIsOtpVerified } from "../../redux/Slices/userSlice";
import { registerUser } from "../../api/authApi";
import styles from "./register.module.scss";
import InputComponent from "../input/InputComponent";
import PhoneInputComponent from "../input-phone-component/PhoneInputComponent";
import Button from "../shared/Button/MainButton";
import BackIcon from "../../assets/images/login/backIcon.png";
import CloseIcon from "../../assets/images/login/CloseButton.png";
import Logo from "../../assets/images/header/icons/LogoDropDownpng.png";
import CheckBox from "../../assets/images/login/checkBox.png";
import { Link } from "react-router-dom";

const Register = () => {
  const dispatch = useDispatch();
  const [isCheck, setIsCheck] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isShowRepeatPassword, setIsShowRepeatPassword] = useState(false);
  const [errorMessages, setErrorMessages] = useState({
    name: "",
    email: "",
    number: "",
    password: "",
    confirmPassword: "",
    number_prefix: "",
    terms: "",
    fin: ""
  });

  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    number_prefix: "",
    number: "",
    password: "",
    confirmPassword: "",
    fin: ""
  });

  const validateForm = () => {
    const newErrors = {
      name: "",
      email: "",
      number: "",
      password: "",
      confirmPassword: "",
      number_prefix: "",
      terms: "",
      fin: ""
    };

    let isValid = true;

    // Ad validasiyası
    if (!formValues.name.trim()) {
      newErrors.name = "Ad və soyad daxil edilməlidir";
      isValid = false;
    }

    // Fin validasiyası
    if (!formValues.fin.trim()) {
      newErrors.fin = "Fin kodunu daxil edin";
      isValid = false;
    }

    // Email validasiyası
    if (!formValues.email.trim()) {
      newErrors.email = "E-poçt ünvanı daxil edilməlidir";
      isValid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(formValues.email)) {
      newErrors.email = "Düzgün e-poçt ünvanı daxil edin";
      isValid = false;
    }

    // Nömrə validasiyası
    if (!formValues.number_prefix) {
      newErrors.number_prefix = "Nömrə prefiksi seçilməlidir";
      isValid = false;
    }

    if (!formValues.number) {
      newErrors.number = "Nömrə daxil edilməlidir";
      isValid = false;
    }

    // Şifrə validasiyası
    if (!formValues.password) {
      newErrors.password = "Şifrə daxil edilməlidir";
      isValid = false;
    } else if (formValues.password.length < 6) {
      newErrors.password = "Şifrə ən azı 6 simvol olmalıdır";
      isValid = false;
    }

    // Təkrar şifrə validasiyası
    if (!formValues.confirmPassword) {
      newErrors.confirmPassword = "Şifrəni təsdiq edin";
      isValid = false;
    } else if (formValues.password !== formValues.confirmPassword) {
      newErrors.confirmPassword = "Şifrələr uyğun deyil";
      isValid = false;
    }

    // İstifadəçi şərtləri validasiyası
    if (!isCheck) {
      newErrors.terms = "İstifadəçi şərtləri ilə razı olmalısınız";
      isValid = false;
    }

    setErrorMessages(newErrors);
    return isValid;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));

    // Error mesajını təmizlə
    if (errorMessages[name as keyof typeof errorMessages]) {
      setErrorMessages(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Form validasiyasını yerinə yetir
    if (!validateForm()) {
      return;
    }

    try {
      const userData = {
        name: formValues.name.trim(),
        email: formValues.email.trim(),
        number: formValues.number,
        number_prefix: parseInt(formValues.number_prefix),
        password: formValues.password,
        confirm_password: formValues.confirmPassword,
        fin: formValues.fin
      };

      const result = await registerUser(userData);

      setFormValues({
        name: "",
        email: "",
        number_prefix: "",
        number: "",
        password: "",
        confirmPassword: "",
        fin: ""
      });

      RegisterNavigation();

    } catch (error: any) {
      console.error("Qeydiyyat zamanı xəta:", error);

      if (error.response && error.response.status === 422) {
        const backendErrors = error.response.data.errors;
        setErrorMessages({
          name: backendErrors.name ? backendErrors.name[0] : "",
          email: backendErrors.email ? backendErrors.email[0] : "",
          number: backendErrors.number ? backendErrors.number[0] : "",
          password: backendErrors.password ? backendErrors.password[0] : "",
          confirmPassword: backendErrors.confirm_password ? backendErrors.confirm_password[0] : "",
          number_prefix: backendErrors.number_prefix ? backendErrors.number_prefix[0] : "",
          terms: errorMessages.terms, // Öncəki terms xətasını saxla
          fin: backendErrors.fin ? backendErrors.fin[0] : "",
        });
      } else {
        console.log("Xəta məlumatı:", error);
        alert("Qeydiyyat zamanı xəta baş verdi. Zəhmət olmasa yenidən cəhd edin.");
      }
    }
  };

  const LoginClose = () => {
    dispatch(setIsRegister(false));
    dispatch(setIsLogin(true));
  };

  const RegisterNavigation = () => {
    dispatch(setIsRegister(false));
    dispatch(setIsLogin(true));
  };

  const OtpVerification = () => {
    dispatch(setIsOtpVerified(true));
    dispatch(setIsRegister(false));
  };

  return (
    <>
      <div className={styles.headerRegister}>
        <div className={styles.backLogin}>
          <img src={BackIcon} alt="BackIcon" onClick={RegisterNavigation} />
          <p className={styles.backLoginText}>Daxil Ol</p>
        </div>
        <Link to={"/"} onClick={LoginClose} className={styles.closeButton}>
          <img src={CloseIcon} alt="CloseIcon" />
        </Link>
      </div>
      <div className={styles.welcomeRegister}>
        <div className={`${styles.welcomeRegisterContent} ${styles.welcomeRegisterHeader}`}>
          <h3 className={styles.welcomeRegisterTitle}>Xoş gəlmisiniz!</h3>
          <img className={styles.logoIcon} src={Logo} alt="Logo" />
          <p className={styles.registerNowText}>
            Hesabınız var?
            <a className={styles.registerNowLink} onClick={RegisterNavigation}>
              Daxil ol
            </a>
          </p>
        </div>
        <div className={styles.welcomeRegisterContent}>
          <h3 className={styles.welcomeRegisterTitle} style={{ marginBottom: 32 }}>
            Qeydiyyatdan keçin
          </h3>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formFlexRow} style={{ display: "flex", gap: 10 }}>
              <InputComponent
                label="Ad, Soyad"
                type="text"
                name="name"
                placeholder="Ad"
                value={formValues.name}
                onChange={handleInputChange}
                error={errorMessages.name}
              />

              <InputComponent
                label="Fin"
                type="text"
                name="fin"
                placeholder="Fin"
                value={formValues.fin}
                onChange={handleInputChange}
                error={errorMessages.fin}
              />
            </div>

            <InputComponent
              label="E-poçt"
              type="email"
              name="email"
              placeholder="poçt"
              value={formValues.email}
              onChange={handleInputChange}
              error={errorMessages.email}
            />

            <PhoneInputComponent
              label="Nömrə"
              id="phone"
              name="number"
              placeholder="00 000 00 00"
              value={formValues.number}
              onChange={handleInputChange}
              selectedCode={formValues.number_prefix}
              onCodeChange={handleInputChange}
              error={errorMessages.number_prefix || errorMessages.number}
            />

            <div className={styles.formFlexRow} style={{ display: "flex", gap: 10 }}>
              <InputComponent
                label="Şifrə"
                type="password"
                name="password"
                placeholder="Şifrə"
                isPassword={true}
                isShowPassword={isShowPassword}
                toggleShowPassword={() => setIsShowPassword(!isShowPassword)}
                value={formValues.password}
                onChange={handleInputChange}
                error={errorMessages.password}
              />
              <InputComponent
                label="Təkrar şifrə"
                type="password"
                name="confirmPassword"
                placeholder="Təkrar şifrə"
                isPassword={true}
                isShowPassword={isShowRepeatPassword}
                toggleShowPassword={() => setIsShowRepeatPassword(!isShowRepeatPassword)}
                value={formValues.confirmPassword}
                onChange={handleInputChange}
                error={errorMessages.confirmPassword}
              />
            </div>

            <div className={styles.checkBoxContainerall}>
              <div className={styles.checkBoxContainer}>
                <div className={styles.checkBox}>
                  <span className={styles.checkBoxImg} onClick={() => setIsCheck(!isCheck)}>
                    {isCheck && <img src={CheckBox} alt="CheckBox" />}
                  </span>
                  <p className={styles.forgetPasswordBtn}>İstifadəçi şərtləri</p>
                </div>
                <p className={styles.checkBoxText}>ilə razıyam</p>
              </div>
              {errorMessages.terms && (
                <p className={styles.errorMessage}>
                  {errorMessages.terms}
                </p>
              )}
            </div>

            <div className={styles.send_button}>
              <Button type="submit" className={styles.send_btn} text="Qeydiyyatdan keç" />
            </div>
          </form>

          <p className={styles.registerNowTextBottom}>
            Hesabınız var?
            <a className={styles.registerNowLink} onClick={RegisterNavigation}>
              Daxil ol
            </a>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;