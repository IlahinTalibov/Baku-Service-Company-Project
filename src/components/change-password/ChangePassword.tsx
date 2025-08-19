import React, { useState } from "react";
import styles from "./changePassword.module.scss";
import BackIcon from "../../assets/images/login/backIcon.png";
import Logo from "../../assets/images/login/LogoLogin.png";
import CloseIcon from "../../assets/images/login/CloseButton.png";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import InputComponent from "../input/InputComponent";
import Button from "../shared/Button/MainButton";
import { setChangePassword, setIsLogin } from "../../redux/Slices/userSlice";
import { ChangePassword as changePasswordApi } from "../../api/authApi";
import { RootState } from "../../redux/store";

const ChangePasswordForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
  const email = useSelector((state: any) => state.user.ForgetPasswordEmail);

  const [formValues, setFormValues] = useState({
    new_password: "",
    confirm_password: "",
  });
  const [loading, setLoading] = useState(false);
  const [errorMessages, setErrorMessages] = useState<string>("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };

  const LoginClose = () => {
    dispatch(setChangePassword(false));
  };

  const ChangePasswordHandler = async () => {
    setLoading(true);
    const { new_password, confirm_password } = formValues;
    if (new_password !== confirm_password) {
      setErrorMessages(translations?.not_equal_pass);
      setLoading(false);
      return;
    }

    try {
      await changePasswordApi({
        email,
        new_password,
        confirm_new_password: new_password,
      });
      dispatch(setChangePassword(false));

      navigate("/login");
      dispatch(setIsLogin(true));
    } catch (error: any) {
      setErrorMessages(translations?.error_occured);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.changePassword}>
      <div className={styles.changePasswordHeader}>
        <div className={styles.backLogin}>
          <img src={BackIcon} alt="BackIcon" onClick={LoginClose} />
        </div>
        <img src={Logo} alt="Logo" className={styles.logo} />
        <Link to={"/"} onClick={LoginClose} className={styles.closeButton}>
          <img src={CloseIcon} alt="CloseIcon" />
        </Link>
      </div>
      <div className={styles.changePasswordContent}>
        <h3 className={styles.changePasswordTitle}>
          {translations?.change_password}
        </h3>
        <p className={styles.changePasswordText}>
          {translations?.add_new_password}
        </p>

        <InputComponent
          label={translations?.new_password}
          type="password"
          name="new_password"
          placeholder="********"
          value={formValues.new_password}
          onChange={handleInputChange}
          error={errorMessages}
        />
        <InputComponent
          label={translations?.confirm_password}
          type="password"
          name="confirm_password"
          placeholder="********"
          value={formValues.confirm_password}
          onChange={handleInputChange}
          error={errorMessages}
        />
      </div>
      <div className={styles.send_button}>
        <Button
          onClick={ChangePasswordHandler}
          className={styles.send_btn}
          text={loading ? translations?.loading : translations?.continue}
        />
      </div>
    </div>
  );
};

export default ChangePasswordForm;
