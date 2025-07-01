import React, { useState } from "react";
import styles from "./login.module.scss";
import { Link, useNavigate } from "react-router-dom";
import CloseIcon from "../../assets/images/login/CloseButton.png";
import Logo from "../../assets/images/header/icons/LogoDropDownpng.png";
import CheckBox from "../../assets/images/login/checkBox.png";
import Button from "../shared/Button/MainButton";
import { useDispatch, useSelector } from "react-redux";
import {
  setIsRegister,
  setIsLogin,
  setIsForgetPassword,
  setIsMessage,
} from "../../redux/Slices/userSlice";
import InputComponent from "../input/InputComponent";
import BackIcon from "../../assets/images/login/backIcon.png";
import LoginService from "../../pages/login/loginService/LoginService";
import LoadingComponent from "../LodingComponent/LoadingComponent";
import { setIsUser } from "../../redux/Slices/userSlice";
import { AxiosError } from "axios";
import { RootState } from "../../redux/store";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isCheck, setIsCheck] = useState(false);
  const [message, setMessage] = useState("");
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
  });

  const [errorMessages, setErrorMessages] = useState({
    email: "",
    password: "",
    general: "",
  });

   const translations = useSelector(
      (state: RootState) => state.translations.data
    );


  const LoginNavigation = () => {
    dispatch(setIsRegister(true));
    dispatch(setIsLogin(false));
  };

  const LoginClose = () => {
    dispatch(setIsRegister(false));
    dispatch(setIsLogin(true));
  };

  const ForgetPassword = () => {
    dispatch(setIsForgetPassword(true));
    dispatch(setIsLogin(false));
  };

  const MessageNavigation = () => {
    dispatch(setIsMessage(true));
    dispatch(setIsLogin(false));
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

  const login = async () => {
    setErrorMessages({
      email: "",
      password: "",
      general: "",
    });

    setLoading(true);
    try {
      const res = await LoginService.login(formValues);
      if (res.status) {
        localStorage.setItem("BscToken", res.token);
        dispatch(setIsUser(true));
        navigate("/");
      } else if (res.message) {
        setErrorMessages((prev) => ({
          ...prev,
          general: res.message,
        }));
      }
    } catch (err) {
      if (err instanceof AxiosError) {
        const errorData = err.response?.data;
        if (errorData?.errors) {
          setErrorMessages({
            email: errorData.errors.email ? errorData.errors.email[0] : "",
            password: errorData.errors.password
              ? errorData.errors.password[0]
              : "",
            general: "",
          });
        }
        else if (errorData?.message) {
          setErrorMessages({
            email: errorData.message.includes("email") ? errorData.message : "",
            password: errorData.message.includes("password")
              ? errorData.message
              : "",
            general: errorData.message,
          });
        }
      } else {
        setErrorMessages({
          email: "Xəta baş verdi",
          password: "Xəta baş verdi",
          general: "Xəta baş verdi",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.welcomeLogin}>
      {loading ? <LoadingComponent /> : null}
      <div className={styles.welcomeLoginContentContainer}>
        <div className={styles.welcomeLoginContent}>
          <h3 className={styles.welcomeLoginTitle}>{translations.welcome_message}</h3>
          <div className={styles.titleImg}>
            <img className={styles.logoIcon} src={Logo} alt="Logo" />
          </div>
          <p className={styles.registerNowText}>
            {translations.no_account}
            <p className={styles.registerNowLink} onClick={LoginNavigation}>
              {translations.register}
            </p>
          </p>
        </div>
        <div className={styles.welcomeLoginContent}>
          <div className={styles.welcomeHeader}>
            <h3 className={styles.welcomeLoginTitle}>{translations.login}</h3>
            <Link to={"/"} onClick={LoginClose} className={styles.closeButton}>
              <img src={CloseIcon} alt="CloseIcon" />
            </Link>
          </div>
          <form action="" className={styles.form}>
            <InputComponent
              label={translations.email}
              type="text"
              name="email"
              placeholder={translations.email}
              value={formValues.email}
              onChange={handleInputChange}
              error={errorMessages.email}
            />

            <InputComponent
              label={translations.password}
              type="password"
              name="password"
              placeholder={translations.password}
              isPassword={true}
              isShowPassword={isShowPassword}
              toggleShowPassword={() => setIsShowPassword(!isShowPassword)}
              value={formValues.password}
              onChange={handleInputChange}
              error={errorMessages.password}
            />

            <div className={styles.checkBoxContainer}>
              <div className={styles.checkBox}>
                <span
                  className={styles.checkBoxImg}
                  onClick={() => setIsCheck(!isCheck)}
                >
                  {isCheck && <img src={CheckBox} alt="CheckBox" />}
                </span>
                <p
                  className={styles.checkBoxText}
                  onClick={() => setIsCheck(!isCheck)}
                >
                  {translations.remember_password}
                </p>
              </div>
              <p onClick={ForgetPassword} className={styles.forgetPasswordBtn}>
                {translations.forgot_password}
              </p>
            </div>
            {errorMessages.general && (
              <div className={styles.errorMessages}>
                <p>{errorMessages.general}</p>
              </div>
            )}

            <div className={styles.send_button}>
              <Button
                className={styles.send_btn}
                text={translations.login}
                onClick={login}
              ></Button>
            </div>
          </form>
        </div>
      </div>

      <p className={styles.registerNowTextBottom}>
        {translations.no_account}
        <p className={styles.registerNowLink} onClick={LoginNavigation}>
          {translations.register}
        </p>
      </p>
    </div>
  );
};

export default Login;
