import React, { useState, useEffect } from "react";
import styles from "./OtpVerify.module.scss";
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
import { RootState } from "../../redux/store";

const OtpVerify: React.FC = () => {
  const dispatch = useDispatch();
  const [otp, setOtp] = useState<string>("");
  const [timer, setTimer] = useState<number>(56);
  const translations = useSelector(
    (state: RootState) => state.translations?.data
  );
  const handleChange = (otp: string) => setOtp(otp);

  const LoginClose = () => {
    dispatch(setIsForgetPassword(false));
    dispatch(setIsRecoveryPassword(false));
    dispatch(setIsLogin(false));
    dispatch(setChangePassword(true));
  };

  const ForgetPasswordNavigation = () => {
    dispatch(setIsOtpVerified(false));
    dispatch(setIsRegister(true));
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
        <img src={Logo} alt="Logo" />
        <Link to={"/"} onClick={LoginClose} className={styles.closeButton}>
          <img src={CloseIcon} alt="CloseIcon" />
        </Link>
      </div>
      <div className={styles.otpCodeContend}>
        <h3 className={styles.otpCodeTitle}>{translations?.otp_code}</h3>
        <p className={styles.otpCodeText}>
          {translations?.enter_registered_email}
        </p>
        <div className={styles.otpCodeContent}>
          <OtpInput
            containerStyle={styles.otpInputContainerStyle}
            inputStyle={styles.otpInputStyle}
            value={otp}
            onChange={handleChange}
            numInputs={6}
            separator={<span style={{ width: 5 }}></span>}
          />

          <span className={styles.resendPasswordSecond}>
            {`00:${timer < 10 ? `0${timer}` : timer}`}
          </span>
          <p className={styles.resendPassword} onClick={handleResendPassword}>
            {translations?.resend_password}
          </p>
        </div>

        <div className={styles.send_button}>
          <Button className={styles.send_btn} text={translations?.confirm} />
        </div>
      </div>
    </div>
  );
};

export default OtpVerify;
