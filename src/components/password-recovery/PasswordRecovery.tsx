import React, { useState, useEffect } from "react";
import styles from "./passwordRecovery.module.scss";
import {
  setChangePassword,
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
import { OtpInput } from "reactjs-otp-input";
import { Link } from "react-router-dom";
import Button from "../shared/Button/MainButton";
import { verifyOtp } from "../../api/authApi";
import { RootState } from "../../redux/store";

interface propsTypes {
  email?: string;
}
const PasswordRecovery: React.FC<propsTypes> = () => {
  const dispatch = useDispatch();
  const [otp, setOtp] = useState<number>();
  const [timer, setTimer] = useState<number>(56);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const email = useSelector((state: any) => state.user.ForgetPasswordEmail);
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );

  const handleChange = (otp: string) => setOtp(Number(otp));

  const LoginClose = () => {
    dispatch(setIsForgetPassword(false));
    dispatch(setIsRecoveryPassword(false));
    dispatch(setIsRegister(false));
    dispatch(setIsOtpVerified(false));
    dispatch(setIsLogin(true));
  };

  const ForgetPasswordNavigation = () => {
    dispatch(setIsRecoveryPassword(false));
    dispatch(setIsForgetPassword(true));
  };

  const handleVerifyOtp = async () => {
    setLoading(true);

    setError("");

    if (!email || email.trim() === "") {
      setError("Zəhmət olmasa, email daxil edin!");
      setLoading(false);
      return;
    }

    if (!otp) {
      setError("Zəhmət olmasa, OTP kodunu daxil edin!");
      setLoading(false);
      return;
    }

    try {
      const response = await verifyOtp(email, otp!);

      dispatch(setIsRecoveryPassword(false));
      dispatch(setIsForgetPassword(false));
      dispatch(setIsLogin(false));
      dispatch(setChangePassword(true));
    } catch (error: any) {
      // Assuming the error response has a message property
      setError(
        error.response?.data?.message ||
        "Xəta baş verdi, zəhmət olmasa yenidən cəhd edin"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleResendPassword = () => {
    setTimer(56);
    setError(""); // Clear error when resending
  };

  return (
    <div className={styles.otpCode}>
      <div className={styles.otpCodeHeader}>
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
      <div className={styles.otpCodeContend}>
        <h3 className={styles.otpCodeTitle}>{translations.password_recovery}</h3>
        <p className={styles.otpCodeText}>
          {translations.enter_registered_email}
        </p>
        <div className={styles.otpCodeContent}>
          <OtpInput
            containerStyle={styles.otpInputContainerStyle}
            inputStyle={styles.otpInputStyle}
            value={otp?.toString() || ""}
            onChange={handleChange}
            numInputs={6}
            separator={<span style={{ width: 5 }}></span>}
          />

          {/* Error message display */}
          {error && <p className={styles.errorMessage}>{error}</p>}

          <span className={styles.resendPasswordSecond}>
            {`00:${timer < 10 ? `0${timer}` : timer}`}
          </span>
          <p className={styles.resendPassword} onClick={handleResendPassword}>
            {translations.resend_password}
          </p>
        </div>

        <div className={styles.send_button}>
          <Button
            className={styles.send_btn}
            text={loading ? translations?.loading : translations?.confirm}

            onClick={handleVerifyOtp}
            disabled={loading}
          />
        </div>
      </div>
    </div>
  );
};

export default PasswordRecovery;
