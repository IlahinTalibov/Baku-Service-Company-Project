import React, { useState } from "react";
// import styles from "./changePassword.module.scss";
import styles from './changePassword.module.scss'
import BackIcon from "../../assets/images/login/backIcon.png";
import Logo from "../../assets/images/login/LogoLogin.png";
import CloseIcon from "../../assets/images/login/CloseButton.png";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import InputComponent from "../input/InputComponent";
import Button from "../shared/Button/MainButton";
import { setChangePassword, setIsLogin } from "../../redux/Slices/userSlice";
import { ChangePassword as changePasswordApi } from "../../api/authApi"; // API funksiyasını fərqli adla import edirik

const ChangePasswordForm = () => { // Komponentin adını dəyişirik
    const dispatch = useDispatch();
    const navigate = useNavigate(); // React Router-in yönləndirmə funksiyası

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

        // Şifrələrin uyğun olub-olmadığını yoxlayırıq
        if (new_password !== confirm_password) {
            setErrorMessages("Şifrələr uyğun deyil.");
            setLoading(false);
            return;
        }

        try {
            // E-poçtu və yeni şifrəni serverə göndəririk
            const response = await changePasswordApi({
                email,
                new_password,
                confirm_new_password: new_password, // confirm_new_password kimi göndəririk
            });

            console.log("Şifrə dəyişdirildi:", response);

            // Eyni zamanda, Redux-da dəyişiklikləri göstəririk
            dispatch(setChangePassword(false));

            navigate("/login");
            dispatch(setIsLogin(true))

        } catch (error: any) {
            setErrorMessages("Xəta baş verdi. Şifrəni dəyişdirmək mümkün olmadı.");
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
                <h3 className={styles.changePasswordTitle}>Şifrə Dəyişdirmək</h3>
                <p className={styles.changePasswordText}>Yeni şifrəni daxil edin və təsdiq edin</p>

                <InputComponent
                    label="Yeni Şifrə"
                    type="password"
                    name="new_password"
                    placeholder="Yeni şifrə"
                    value={formValues.new_password}
                    onChange={handleInputChange}
                    error={errorMessages}
                />
                <InputComponent
                    label="Şifrəni Təkrar Daxil Edin"
                    type="password"
                    name="confirm_password"
                    placeholder="Şifrəni təkrar daxil edin"
                    value={formValues.confirm_password}
                    onChange={handleInputChange}
                    error={errorMessages}
                />
            </div>
            <div className={styles.send_button}>
                <Button
                    onClick={ChangePasswordHandler}
                    className={styles.send_btn}
                    text={loading ? "Yüklənir..." : "Davam et"}
                />
            </div>
        </div>
    );
};

export default ChangePasswordForm;
