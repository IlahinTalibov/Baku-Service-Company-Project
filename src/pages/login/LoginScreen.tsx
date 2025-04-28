import LoginComponents from "../../components/loginComponents/LoginComponents";
import styles from "./loginScreen.module.scss";
const LoginScreen = () => {
  return (
    <div className={styles.LoginScreen}>
      <div className={styles.row}>
        <div className={styles.loginContainer}>
        <LoginComponents/>
        </div>
      </div>
    </div>
  );
};
export default LoginScreen;