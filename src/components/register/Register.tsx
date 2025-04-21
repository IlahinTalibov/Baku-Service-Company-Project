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

const Register = () => {
  const dispach = useDispatch();
  const [isCheck, setIsCheck] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isShowRepeatPassword, setIsShowRepeatPassword] = useState(false);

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
    console.log(name, value)
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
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

    if (formValues.password !== formValues.confirmPassword) {
      alert("Şifrələr uyğun deyil!");
      return;
    }

    if (!isCheck) {
      alert("İstifadəçi şərtləri ilə razı olmalısınız!");
      return;
    }

    try {
      // const countryCode = parseInt(formValues.number_prefix.replace(/\D/g, '')); // Ölkə kodunu tək rəqəm olaraq göndəririk

      // Burada countryCode ve phone ayrı ayrı göndərilir.
      const userData = {
        name: formValues.name.trim(),
        email: formValues.email.trim(),
        number: formValues.number,
        // countryCode:countryCode,
        number_prefix: parseInt(formValues.number_prefix.concat("+", "")),
        password: formValues.password,
        confirm_password: formValues.confirmPassword,
      };

      console.log("Sending data:", userData);

      const result = await registerUser(userData);
      console.log("Qeydiyyat uğurludur:", result);

      setFormValues({
        name: "",
        email: "",
        number_prefix: "",
        number: "",
        password: "",
        confirmPassword: "",
      });

      alert("Qeydiyyat uğurla tamamlandı!");
      OtpVerification()
    } catch (error: any) {
      console.error("Qeydiyyat zamanı xəta:", error);
      alert("Qeydiyyat zamanı xəta baş verdi.");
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
              name="number"
              placeholder="00 000 00 00"
              value={formValues.number}
              onChange={handleNumberInputChange}
              selectedCode={formValues.number_prefix}
              onCodeChange={handleInputChange}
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
              />
            </div>
            <div className={styles.checkBoxContainer}>
              <div className={styles.checkBox}>
                <span className={styles.checkBoxImg} onClick={() => setIsCheck(!isCheck)}>
                  {isCheck && <img src={CheckBox} alt="CheckBox" />}
                </span>
                <p className={styles.forgetPasswordBtn}>İstifadəçi şərtləri</p>
              </div>
              <p className={styles.checkBoxText}>ilə razıyam</p>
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
