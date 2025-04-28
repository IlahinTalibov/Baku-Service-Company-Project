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
// import { error } from "console";

const Register = () => {
  const dispach = useDispatch();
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
    terms: ""
  });


  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    number_prefix: "",
    number: "",
    password: "",
    confirmPassword: ""
  });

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
  const handleNumberInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    console.log(name, value)
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: parseInt(value),
    }));
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setErrorMessages({
      name: "",
      email: "",
      number: "",
      password: "",
      confirmPassword: "",
      number_prefix: "",
      terms: ""
    });

    if (formValues.password !== formValues.confirmPassword) {
      setErrorMessages(prev => ({
        ...prev,
        confirmPassword: "Şifrələr uyğun deyil!"
      }));
      return;
    }

    if (!isCheck) {
      setErrorMessages(prev => ({
        ...prev,
        terms: "İstifadəçi şərtləri ilə razı olmalısınız!"  // Şərt qəbul edilmədikdə mesajı burada əlavə edirik
      }));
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
      };

      const result = await registerUser(userData);

      setFormValues({
        name: "",
        email: "",
        number_prefix: "",
        number: "",
        password: "",
        confirmPassword: "",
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
          terms: ""
        });
      } else {
        console.log("Xəta məlumatı:", error);
        alert("Qeydiyyat zamanı xəta baş verdi. Zəhmət olmasa yenidən cəhd edin.");
      }
    }
  };



  const LoginClose = () => {
    dispach(setIsRegister(false));
    dispach(setIsLogin(true));
  };

  const RegisterNavigation = () => {
    dispach(setIsRegister(false));
    dispach(setIsLogin(true));
  };


  const OtpVerification = () => {
    dispach(setIsOtpVerified(true));
    dispach(setIsRegister(false));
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
                error={errorMessages.name.charAt(0).toUpperCase() + errorMessages.name.slice(1)}
              />

              <InputComponent
                label="E-poçt"
                type="email"
                name="email"
                placeholder="poçt"
                value={formValues.email}
                onChange={handleInputChange}
                error={errorMessages.email.charAt(0).toUpperCase() + errorMessages.email.slice(1)}
              />
            </div>

            <PhoneInputComponent
              label="Nömrə"
              id="phone"
              name="number"
              placeholder="00 000 00 00"
              value={formValues.number}
              onChange={handleInputChange}
              selectedCode={formValues.number_prefix}
              onCodeChange={handleInputChange}
              error={errorMessages.number_prefix && errorMessages.number.charAt(0).toUpperCase() + errorMessages.number.slice(1)}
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
                error={errorMessages.password.charAt(0).toUpperCase() + errorMessages.password.slice(1)}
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
                error={errorMessages.confirmPassword.charAt(0).toUpperCase() + errorMessages.confirmPassword.slice(1)}
              />
                </div>
              <InputComponent
                label="Fin"
                type="text"
                name="fin"
                placeholder="Fin"
                value={formValues.email}
                onChange={handleInputChange}
              // error={errorMessages.email.charAt(0).toUpperCase() + errorMessages.email.slice(1)}
              />
            <div className={styles.checkBoxContainerall} >
              <div className={styles.checkBoxContainer}>
                <div className={styles.checkBox}>
                  <span className={styles.checkBoxImg} onClick={() => setIsCheck(!isCheck)}>
                    {isCheck && <img src={CheckBox} alt="CheckBox" />}
                  </span>
                  <p className={styles.forgetPasswordBtn}>İstifadəçi şərtləri</p>
                </div>
                <p className={styles.checkBoxText}>ilə razıyam</p>
              </div>
              {errorMessages.terms ? <p className={`${styles.errorMessage} ${errorMessages.terms ? styles.visible : styles.hidden}`}>{errorMessages.terms.charAt(0).toUpperCase() + errorMessages.terms.slice(1)}</p>


                : <p style={{ visibility: 'hidden' }}>em</p>

              }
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
