import { useState } from "react";
import styles from "./register.module.scss";
import { Link } from "react-router-dom";
import BackIcon from "../../assets/images/login/backIcon.png";
import CloseIcon from "../../assets/images/login/CloseButton.png";
import Logo from "../../assets/images/header/icons/LogoDropDownpng.png";
import CheckBox from "../../assets/images/login/checkBox.png";
import Button from "../shared/Button/MainButton";
import { setIsLogin, setIsRegister } from "../../redux/Slices/userSlice";
import { useDispatch } from "react-redux";
import InputComponent from "../input/InputComponent";
import PhoneInputComponent from "../input-phone-component/PhoneInputComponent";

const Register = () => {
  const dispach = useDispatch();
  const [isCheck, setIsCheck] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isShowRepeatPassword, setIsShowRepeatPassword] = useState(false);
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    countryCode: "",
    phone: "",
    password: "",
    repeatPassword: "",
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
    dispach(setIsRegister(false));
    dispach(setIsLogin(true));
  };

  const RegisterNavigation = () => {
    dispach(setIsRegister(false));
    dispach(setIsLogin(true));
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
        <div
          className={`${styles.welcomeRegisterContent} ${styles.welcomeRegisterHeader}`}
        >
          <div className={styles.backLogin}>
            <img src={BackIcon} alt="BackIcon" onClick={RegisterNavigation} />
          </div>
          <h3 className={styles.welcomeRegisterTitle}>Xoş gəlmisiniz!</h3>
          <img className={styles.logoIcon} src={Logo} alt="Logo" />
          <p className={styles.registerNowText}>
            Hesabınız var?
            <a href="/" className={styles.registerNowLink} onClick={RegisterNavigation}>
              Daxil ol
            </a>
          </p>
        </div>
        <div className={styles.welcomeRegisterContent}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <h3
              className={styles.welcomeRegisterTitle}
              style={{ marginBottom: 32 }}
            >
              Qeydiyyatdan keçin
            </h3>
          </div>

          <form action="" className={styles.form}>
            <div
              className={styles.formFlexRow}
              style={{ display: "flex", gap: 10 }}
            >
              <InputComponent
                label="Ad, Soyad"
                type="text"
                name="name"
                placeholder="Ad"
                value={formValues.name}
                onChange={handleInputChange}
              />
              <InputComponent
                label="E-poçt"
                type="email"
                name="email"
                placeholder="example@gmail.com"
                value={formValues.email}
                onChange={handleInputChange}
              />
            </div>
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
            <div
              className={styles.formFlexRow}
              style={{ display: "flex", gap: 10 }}
            >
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
              <InputComponent
                label="Təkrar şifrə"
                type="password"
                name="repeatPassword"
                placeholder="Təkrar şifrə"
                isPassword={true}
                isShowPassword={isShowRepeatPassword}
                toggleShowPassword={() =>
                  setIsShowRepeatPassword(!isShowRepeatPassword)
                }
                value={formValues.repeatPassword}
                onChange={handleInputChange}
              />
            </div>
            <div className={styles.checkBoxContainer}>
              <div className={styles.checkBox}>
                <span
                  className={styles.checkBoxImg}
                  onClick={() => setIsCheck(!isCheck)}
                >
                  {isCheck && <img src={CheckBox} alt="CheckBox" />}
                </span>
                <p className={styles.forgetPasswordBtn}>İstifadəçi şərtləri </p>
              </div>
              <p className={styles.checkBoxText}>ilə razıyam</p>
            </div>
            <div className={styles.send_button}>
              <Button
                className={styles.send_btn}
                text="Qeydiyyatdan keç"
              ></Button>
            </div>
          </form>

          <p className={styles.registerNowTextBottom}>
            Hesabınız var?
            <a href="/" className={styles.registerNowLink} onClick={RegisterNavigation}>
              Daxil ol
            </a>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;
