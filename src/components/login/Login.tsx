import { useState } from "react";
import styles from "./login.module.scss";
import { Link } from "react-router-dom";
import CloseIcon from "../../assets/images/login/CloseButton.png";
import Logo from "../../assets/images/header/icons/LogoDropDownpng.png";
import CheckBox from "../../assets/images/login/checkBox.png";
import Button from "../shared/Button/MainButton";
import { useDispatch } from "react-redux";
import {
  setIsRegister,
  setIsLogin,
  setIsForgetPassword,
} from "../../redux/Slices/userSlice";
import InputComponent from "../input/InputComponent";
import PhoneInputComponent from "../input-phone-component/PhoneInputComponent";
import BackIcon from "../../assets/images/login/backIcon.png";

const Login = () => {
  const dispach = useDispatch();
  const [isCheck, setIsCheck] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [formValues, setFormValues] = useState({
    countryCode: "",
    phone: "",
    password: "",
  });
  const LoginNavigation = () => {
    dispach(setIsRegister(true));
    dispach(setIsLogin(false));
  };
  const LoginClose = () => {
    dispach(setIsRegister(false));
    dispach(setIsLogin(true));
  };
  const ForgetPassword = () => {
    dispach(setIsForgetPassword(true));
    dispach(setIsLogin(false));
  };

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

  return (
    <div className={styles.welcomeLogin}>
      <div className={styles.welcomeLoginContentContainer}>
        <div className={styles.welcomeLoginContent}>
          <div className={styles.welcomeHeader}>
            <div className={styles.backLogin}>
              <Link to={"/"} onClick={LoginClose}>
                <img src={BackIcon} alt="BackIcon" onClick={LoginClose} />
              </Link>
            </div>

            <div className={styles.titleImg}>
              <h3 className={styles.welcomeLoginTitle}>Xoş gəlmisiniz!</h3>
              <img className={styles.logoIcon} src={Logo} alt="Logo" />
            </div>
          </div>
          <p className={styles.registerNowText}>
            Hesabınız yoxdur?
            <a className={styles.registerNowLink} onClick={LoginNavigation}>
              Qeydiyyatdan keçin
            </a>
          </p>
        </div>
        <div className={styles.welcomeLoginContent}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <h3
              className={styles.welcomeLoginTitle}
              style={{ marginBottom: 32 }}
            >
              Daxil ol
            </h3>
            <Link to={"/"} onClick={LoginClose} className={styles.closeButton}>
              <img src={CloseIcon} alt="CloseIcon" />
            </Link>
          </div>
          <form action="" className={styles.form}>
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
            />
            <div className={styles.checkBoxContainer}>
              <div className={styles.checkBox}>
                <span
                  className={styles.checkBoxImg}
                  onClick={() => setIsCheck(!isCheck)}
                >
                  {isCheck && <img src={CheckBox} alt="CheckBox" />}
                </span>
                <p className={styles.checkBoxText}>Şifrəni yadda saxla</p>
              </div>
              <p onClick={ForgetPassword} className={styles.forgetPasswordBtn}>
                Şifrəni unutdunmu?
              </p>
            </div>
            <div className={styles.send_button}>
              <Button className={styles.send_btn} text="Daxil ol"></Button>
            </div>
          </form>
        </div>
      </div>

      <p className={styles.registerNowTextBottom}>
        Hesabınız yoxdur?
        <a className={styles.registerNowLink} onClick={LoginNavigation}>
          Qeydiyyatdan keçin
        </a>
      </p>
    </div>
  );
};

export default Login;
