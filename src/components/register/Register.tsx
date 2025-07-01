import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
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
import { RootState } from "../../redux/store";

const Register = () => {
  const dispatch = useDispatch();
  const [isCheck, setIsCheck] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isShowRepeatPassword, setIsShowRepeatPassword] = useState(false);
   const translations = useSelector(
     (state: RootState) => state.translations.data
   );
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
    number_prefix: "994",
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

    if (!formValues.name.trim()) {
      newErrors.name = "Ad və soyad daxil edilməlidir";
      isValid = false;
    }

    if (!formValues.fin.trim()) {
      newErrors.fin = "Fin kodunu daxil edin";
      isValid = false;
    }

    if (!formValues.email.trim()) {
      newErrors.email = "E-poçt ünvanı daxil edilməlidir";
      isValid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(formValues.email)) {
      newErrors.email = "Düzgün e-poçt ünvanı daxil edin";
      isValid = false;
    }

    if (!formValues.number_prefix) {
      newErrors.number_prefix = "Nömrə prefiksi seçilməlidir";
      isValid = false;
    }

    if (!formValues.number) {
      newErrors.number = "Nömrə daxil edilməlidir";
      isValid = false;
    }

    if (!formValues.password) {
      newErrors.password = "Şifrə daxil edilməlidir";
      isValid = false;
    } else if (formValues.password.length < 6) {
      newErrors.password = "Şifrə ən azı 6 simvol olmalıdır";
      isValid = false;
    }

    if (!formValues.confirmPassword) {
      newErrors.confirmPassword = "Şifrəni təsdiq edin";
      isValid = false;
    } else if (formValues.password !== formValues.confirmPassword) {
      newErrors.confirmPassword = "Şifrələr uyğun deyil";
      isValid = false;
    }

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

    if (errorMessages[name as keyof typeof errorMessages]) {
      setErrorMessages(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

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
        number_prefix: "994",
        number: "",
        password: "",
        confirmPassword: "",
        fin: ""
      });

      RegisterNavigation();

    } catch (error: any) {

      if (error.response && error.response.status === 422) {
        const backendErrors = error.response.data.errors;
        setErrorMessages({
          name: backendErrors.name ? backendErrors.name[0] : "",
          email: backendErrors.email ? backendErrors.email[0] : "",
          number: backendErrors.number ? backendErrors.number[0] : "",
          password: backendErrors.password ? backendErrors.password[0] : "",
          confirmPassword: backendErrors.confirm_password ? backendErrors.confirm_password[0] : "",
          number_prefix: backendErrors.number_prefix ? backendErrors.number_prefix[0] : "",
          terms: errorMessages.terms,
          fin: backendErrors.fin ? backendErrors.fin[0] : "",
        });
      } else {
        console.log("Xəta məlumatı:", error);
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
          <p className={styles.backLoginText}>{translations?.login}</p>
        </div>
        <Link to={"/"} onClick={LoginClose} className={styles.closeButton}>
          <img src={CloseIcon} alt="CloseIcon" />
        </Link>
      </div>
      <div className={styles.welcomeRegister}>
        <div className={`${styles.welcomeRegisterContent} ${styles.welcomeRegisterHeader}`}>
          <h3 className={styles.welcomeRegisterTitle}>{translations?.welcome_message}</h3>
          <img className={styles.logoIcon} src={Logo} alt="Logo" />
          <p className={styles.registerNowText}>
            {translations?.have_account}
            <a className={styles.registerNowLink} onClick={RegisterNavigation}>
              {translations?.login}
            </a>
          </p>
        </div>
        <div className={styles.welcomeRegisterContent}>
          <h3 className={styles.welcomeRegisterTitle} style={{ marginBottom: 32 }}>
            {translations?.register}
          </h3>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formFlexRow} style={{ display: "flex", gap: 10 }}>
              <InputComponent
                label={translations?.fullname}
                type="text"
                name="name"
                placeholder={""}
                value={formValues.name}
                onChange={handleInputChange}
                error={errorMessages.name}
              />

              <InputComponent
                label={translations?.fin}
                type="text"
                name="fin"
                placeholder=""
                value={formValues.fin}
                onChange={handleInputChange}
                error={errorMessages.fin}
              />
            </div>

            <InputComponent
              label={translations?.email}
              type="email"
              name="email"
              placeholder=""
              value={formValues.email}
              onChange={handleInputChange}
              error={errorMessages.email}
            />

            <PhoneInputComponent
              label={translations?.number}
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
                label={translations?.password}
                type="password"
                name="password"
                placeholder=""
                isPassword={true}
                isShowPassword={isShowPassword}
                toggleShowPassword={() => setIsShowPassword(!isShowPassword)}
                value={formValues.password}
                onChange={handleInputChange}
                error={errorMessages.password}
              />
              <InputComponent
                label={translations?.confirm_password}
                type="password"
                name="confirmPassword"
                placeholder=""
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
                  <p className={styles.forgetPasswordBtn}>{translations?.terms_conditions}</p>
                </div>
                <p className={styles.checkBoxText}>{translations?.lorem}</p>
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