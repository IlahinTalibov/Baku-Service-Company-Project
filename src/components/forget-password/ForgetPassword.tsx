import React, { useState } from "react";
import styles from "./forgetPassword.module.scss";
import {
  setChangePassword,
  setForgetPaswordEmail,
  setIsForgetPassword,
  setIsLogin,
  setIsOtpVerified,
  setIsRecoveryPassword,
  setIsRegister,
} from "../../redux/Slices/userSlice";
import BackIcon from "../../assets/images/login/backIcon.png";
import Logo from "../../assets/images/login/LogoLogin.png";
import CloseIcon from "../../assets/images/login/CloseButton.png";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import InputComponent from "../input/InputComponent";
import Button from "../shared/Button/MainButton";
import { sendForgetPassword } from "../../api/authApi";
import PasswordRecovery from "../password-recovery/PasswordRecovery";
import { RootState } from "../../redux/store";

const ForgetPassword = () => {
  const dispatch = useDispatch();
  const [formValues, setFormValues] = useState({
    email: "",
    countryCode: "",
    phone: "",
  });
  const translations = useSelector(
      (state: RootState) => state.translations.data
    );
  const [loading, setLoading] = useState(false);
  const [showRecovery, setShowRecovery] = useState(false);
  const [responseEmailData, setResponseEmailData] = useState<string>("");
  const [errorMessages, setErrorMessages] = useState<string>("");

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
    dispatch(setIsForgetPassword(false));
    dispatch(setIsRecoveryPassword(false));
    dispatch(setIsRegister(false));
    dispatch(setIsOtpVerified(false));
    dispatch(setIsLogin(true));
  };

  const ForgetPasswordNavigation = () => {
    dispatch(setIsForgetPassword(false));
    dispatch(setIsLogin(true));
  };

  const GoToRecoveryPassword = async () => {
    setLoading(true);
    const { email } = formValues;
    try {
      const response = await sendForgetPassword(email);
      const emailFromResponse = response.email;
      dispatch(setForgetPaswordEmail(emailFromResponse));
      dispatch(setIsForgetPassword(false));
      dispatch(setIsRecoveryPassword(true));
      setResponseEmailData(emailFromResponse);
      setShowRecovery(true);
    } catch (error: any) {
      setErrorMessages(error.response.data.message);
    } finally {
      setLoading(false);
    }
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
        <img src={Logo} alt="Logo" className={styles.logo} />
        <Link to={"/"} onClick={LoginClose} className={styles.closeButton}>
          <img src={CloseIcon} alt="CloseIcon" />
        </Link>
      </div>
      <div className={styles.forgetPasswordContend}>
        <h3 className={styles.forgetPasswordTitle}>{translations.password_recovery}</h3>
        <p className={styles.forgetPasswordText}>
          {translations.enter_registered_email}
        </p>
        <InputComponent
          label={translations.email}
          type="email"
          name="email"
          placeholder={translations.email}
          value={formValues.email}
          onChange={handleInputChange}
          error={errorMessages}
        />
      </div>
      {showRecovery && <PasswordRecovery email={responseEmailData} />}
      <div className={styles.send_button}>
        <Button
          onClick={GoToRecoveryPassword}
          className={styles.send_btn}
          text={loading ? translations?.loading : translations?.continue}

        />
      </div>
    </div>
  );
};

export default ForgetPassword;
