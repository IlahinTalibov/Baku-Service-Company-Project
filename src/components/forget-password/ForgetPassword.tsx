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
import { sendForgetPassword } from "../../api/authApi";
import PasswordRecovery from "../password-recovery/PasswordRecovery";  // PasswordRecovery import

const ForgetPassword = () => {
  const dispatch = useDispatch();
  const [formValues, setFormValues] = useState({
    email: "",
    countryCode: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [showRecovery, setShowRecovery] = useState(false);
  const [responseEmailData, setResponseEmailData] = useState<string>(
    ''
  );  // Initialize with empty string

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
    dispatch(setIsLogin(true));
  };

  const ForgetPasswordNavigation = () => {
    dispatch(setIsForgetPassword(false));
    dispatch(setIsLogin(true));
  };

  const GoToRecoveryPassword = async () => {
    setLoading(true);
    const { email } = formValues; // Get email from form values
    if (!email) {
      alert("Zəhmət olmasa, e-poçt adresinizi daxil edin!");
      setLoading(false);
      return;
    }

    try {
      const response = await sendForgetPassword(email);
      console.log("OTP göndərildi:", response);

      // Assuming the response contains the email under `response.email`:
      const emailFromResponse = response.email;

      // Set the email in the state
      setResponseEmailData(emailFromResponse);

      // Also set the responseData if needed for later use
      console.log("emailFromResponse",emailFromResponse)
      dispatch(setIsForgetPassword(false));
      dispatch(setIsRecoveryPassword(true));

      setShowRecovery(true);

    } catch (error) {
      console.error("OTP göndərərkən xəta:", error);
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
          <Button
            onClick={GoToRecoveryPassword}
            className={styles.send_btn}
            text={loading ? "Yüklenir..." : "Davam et"}
            disabled={loading}
          />
        </div>
      </div>

      {/* Ensure responseEmailData contains the email */}
      {showRecovery && (
        <PasswordRecovery email={responseEmailData} />
      )}
    </div>
  );
};

export default ForgetPassword;
