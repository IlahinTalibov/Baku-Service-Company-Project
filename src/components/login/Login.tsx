import { useState } from "react";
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
import PhoneInputComponent from "../input-phone-component/PhoneInputComponent";
import BackIcon from "../../assets/images/login/backIcon.png";
import LoginService from "../../pages/login/loginService/LoginService";
import LoadingComponent from "../LodingComponent/LoadingComponent";
import { setIsUser } from "../../redux/Slices/userSlice";
import ModalComponent from "../ui/modal-component/ModalComponent";
import { Modal } from "antd"; // Ant Design Modal'ı import et
import { AxiosError } from "axios";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isCheck, setIsCheck] = useState(false);
  const [message, setMessage] = useState("")
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState({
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
    setLoading(true);
    try {
      console.log(formValues);
      const res = await LoginService.login(formValues);

      if (res.status) {
        console.log("token", res);
        localStorage.setItem("BscToken", res.token);
        dispatch(setIsUser(true));
        navigate("/");
      } else {
        console.log("Login failed, status not true");
        showErrorModal(res.message);
      }
    } catch (err) {
      console.error("Login error:", err);

      // Türü AxiosError olarak belirtmek
      if (err instanceof AxiosError) {
        showErrorModal(err?.response?.data?.message || "Bir hata oluştu.");
      } else {
        // Eğer err başka bir türse, genel hata mesajı ver
        showErrorModal("Bir hata oluştu.");
      }
    } finally {
      setLoading(false);
    }
  };

  const showErrorModal = (message: string) => {
    Modal.error({
      title: "Hata",
      content: message,
      onOk() { },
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
            {/* <PhoneInputComponent
              label="Nömrə"
              id="phone"
              name="phone"
              placeholder="00 000 00 00"
              value={formValues.phone}
              onChange={handleInputChange}
              selectedCode={formValues.countryCode}
              onCodeChange={handleInputChange}
            /> */}
            <InputComponent
              label="Email"
              type="text"
              name="email"
              placeholder="Email"
              value={formValues.email}
              onChange={handleInputChange}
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

      {/* {message && <ModalComponent title={""} subTitle=""  >salma</ModalComponent>}  */}

    </div>
  );
};

export default Login;