import React, { useState } from "react";
import styles from "./forgetPassword.module.scss";
import { setIsForgetPassword, setIsLogin, setIsRecoveryPassword } from "../../redux/Slices/userSlice";
import BackIcon from "../../assets/images/login/backIcon.png";
import Logo from "../../assets/images/login/LogoLogin.png";
import CloseIcon from "../../assets/images/login/CloseButton.png";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import PhoneInputComponent from "../input-phone-component/PhoneInputComponent";
import InputComponent from "../input/InputComponent";
import Button from "../shared/Button/MainButton";
const ForgetPassword = () => {
  const dispach = useDispatch();
  const [formValues, setFormValues] = useState({
    email: "",
    countryCode: "",
    phone: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (e.target instanceof HTMLSelectElement) {
      setFormValues((prevValues) => ({
        ...prevValues,
        countryCode: value,
      }));
    } else {
      setFormValues((prevValues) => ({
        ...prevValues,
        [name]: value,
      }));
    }
  };
  const LoginClose = () => {
    dispach(setIsForgetPassword(false));
    dispach(setIsLogin(true));
  };

  const ForgetPasswordNavigation = () => {
    dispach(setIsForgetPassword(false));
    dispach(setIsLogin(true));
  };
  const GoToRecoveryPassword = () => {
    console.log('hello')
    dispach(setIsForgetPassword(false));
    dispach(setIsRecoveryPassword(true));
  };

 
  return (
    <div className={styles.forgetPassword}>
      <div className={styles.forgetPasswordHeader}>
        <div className={styles.backLogin}>
          <img
            src={BackIcon}
            alt="BackIcon"
            onClick={ForgetPasswordNavigation}
          />
        </div>
        <img src={Logo} alt="Logo" />
        <Link to={"/"} onClick={LoginClose} className={styles.closeButton}>
          <img src={CloseIcon} alt="CloseIcon" />
        </Link>
      </div>
      <div className={styles.forgetPasswordContend}>
        <h3 className={styles.forgetPasswordTitle}>Şifrə bərpası</h3>
        <p className={styles.forgetPasswordText}>
          Qeydiyyatdan keçdiyiniz e-poçt adresini zəhmət olmas qeyd edin
        </p>
        <PhoneInputComponent
          label="Nömrə"
          id="phone"
          name="phone"
          placeholder="00 000 00 00"
          value={formValues.phone}
          onChange={handleInputChange}
          countryCodes={["+994", "+90", "+1", "+44"]}
          selectedCode={formValues.countryCode}
          onCodeChange={handleInputChange}
        />
        <p className={styles.andOr}>Və ya</p>
        <InputComponent
          label="E-poçt"
          type="email"
          name="email"
          placeholder="example@gmail.com"
          value={formValues.email}
          onChange={handleInputChange}
        />
        <div className={styles.send_button}>
          <Button onClick={GoToRecoveryPassword} className={styles.send_btn} text="Davam et"></Button>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
