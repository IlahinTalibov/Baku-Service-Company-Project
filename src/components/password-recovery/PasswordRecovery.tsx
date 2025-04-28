import React, { useState, useEffect } from "react";
import styles from "./passwordRecovery.module.scss";
import { setIsForgetPassword, setIsLogin, setIsRecoveryPassword } from "../../redux/Slices/userSlice";
import BackIcon from "../../assets/images/login/backIcon.png";
import Logo from "../../assets/images/login/LogoLogin.png";
import CloseIcon from "../../assets/images/login/CloseButton.png";
import { useDispatch, useSelector } from "react-redux";
import { OtpInput } from "reactjs-otp-input";
import { Link } from "react-router-dom";
import Button from "../shared/Button/MainButton";
import { verifyOtp } from "../../api/authApi";

interface propsTypes {
  email?: string
}
const PasswordRecovery: React.FC<propsTypes> = () => {
  const dispatch = useDispatch();
  const [otp, setOtp] = useState<number>();
  const [timer, setTimer] = useState<number>(56);
  const [loading, setLoading] = useState(false);
  const email = useSelector((state: any) => state.user.ForgetPasswordEmail);

  console.log("email", email)

  const handleChange = (otp: string) => setOtp(Number(otp));

  const LoginClose = () => {
    dispatch(setIsForgetPassword(false));
    dispatch(setIsRecoveryPassword(false));
    dispatch(setIsLogin(true));
  };

  const ForgetPasswordNavigation = () => {
    dispatch(setIsRecoveryPassword(false));
    dispatch(setIsForgetPassword(true));
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    if (!email || email.trim() === "") {
      alert("Zəhmət olmasa, email daxil edin!");
      setLoading(false);
      return;
    }

    try {
      console.log("gonderilen", email)
      const response = await verifyOtp(email, otp!);
      console.log("OTP təsdiq olundu:", response);

      dispatch(setIsRecoveryPassword(false));
      dispatch(setIsForgetPassword(false));
      dispatch(setIsLogin(true));

    } catch (error) {
      console.error("OTP təsdiq edilərkən xəta:", error);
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
        <h3 className={styles.otpCodeTitle}>Şifrə bərpası</h3>
        <p className={styles.otpCodeText}>
          Qeydiyyatdan keçdiyiniz e-poçt adresini zəhmət olmas qeyd edin
        </p>
        <div className={styles.otpCodeContent}>
          <OtpInput
            containerStyle={styles.otpInputContainerStyle}
            inputStyle={styles.otpInputStyle}
            value={otp?.toString() || ""} // OTP dəyərini stringə çevirdik
            onChange={handleChange}
            numInputs={6}
            separator={<span style={{ width: 5 }}></span>}
          />

          <span className={styles.resendPasswordSecond}>
            {`00:${timer < 10 ? `0${timer}` : timer}`}
          </span>
          <p className={styles.resendPassword} onClick={handleResendPassword}>
            Yenidən şifrə göndər
          </p>
        </div>

        <div className={styles.send_button}>
          <Button
            className={styles.send_btn}
            text={loading ? "Yüklenir..." : "Təsdiqlə"}
            onClick={handleVerifyOtp}
            disabled={loading}
          />
        </div>
      </div>
    </div>
  );
};

export default PasswordRecovery;
