import React, { useState } from "react";
import styles from "./login.module.scss";
import { Link, useNavigate } from "react-router-dom";
import CloseIcon from "../../assets/images/login/CloseButton.png";
import Logo from "../../assets/images/header/icons/LogoDropDownpng.png";
import CheckBox from "../../assets/images/login/checkBox.png";
import Button from "../shared/Button/MainButton";
import { useDispatch } from "react-redux";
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
import { Modal } from "antd";
import { AxiosError } from "axios";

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
  });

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
    // Clear previous errors
    setErrorMessages({
      email: "",
      password: "",
    });

    setLoading(true);
    try {
      const res = await LoginService.login(formValues);

      if (res.status) {
        localStorage.setItem("BscToken", res.token);
        dispatch(setIsUser(true));
        navigate("/");
      }
    } catch (err) {
      if (err instanceof AxiosError) {
        const errorData = err.response?.data;
        // alert(err.response?.data)
        // Handle field-specific errors from backend
        if (errorData?.errors) {
          setErrorMessages({
            email: errorData.errors.email ? errorData.errors.email[0] : "",
            password: errorData.errors.password ? errorData.errors.password[0] : "",
          });
        }
        // Handle single error message format (as shown in your image)
        else if (errorData?.message) {
          if (errorData.message.includes("sifre")) {
            setErrorMessages(prev => ({
              ...prev,
              password: errorData.message
            }));
          } else if (errorData.message.includes("email")) {
            setErrorMessages(prev => ({
              ...prev,
              email: errorData.message
            }));
          } else {
            showErrorModal(errorData.message);
          }
        } else {
          showErrorModal("Xəta baş verdi");
        }
      } else {
        showErrorModal("Xəta baş verdi");
      }
    } finally {
      setLoading(false);
    }
  };

  const showErrorModal = (message: string) => {
    Modal.error({
      title: "Hata",
      content: message,
      onOk() {},
    });
  };

  return (
    <div className={styles.welcomeLogin}>
      {loading ? <LoadingComponent /> : null}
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
            <InputComponent
              label="Email"
              type="text"
              name="email"
              placeholder="Email"
              value={formValues.email}
              onChange={handleInputChange}
              error={errorMessages.email}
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
              error={errorMessages.password}
            />
            <div className={styles.checkBoxContainer}>
              {/* <div className={styles.checkBox}>
                <span
                  className={styles.checkBoxImg}
                  onClick={() => setIsCheck(!isCheck)}
                >
                  {isCheck && <img src={CheckBox} alt="CheckBox" />}
                </span>
                <p className={styles.checkBoxText}>Şifrəni yadda saxla</p>
              </div> */}
              <p onClick={ForgetPassword} className={styles.forgetPasswordBtn}>
                Şifrəni unutdunmu?
              </p>
            </div>
            <div className={styles.send_button}>
              <Button
                className={styles.send_btn}
                text="Daxil ol"
                onClick={login}
              ></Button>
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
