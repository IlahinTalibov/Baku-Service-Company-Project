import Login from "../login/Login";
import Register from "../register/Register";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import ForgetPassword from "../forget-password/ForgetPassword";
import { setIsRecoveryPassword } from "../../redux/Slices/userSlice";
import PasswordRecovery from "../password-recovery/PasswordRecovery";

const LoginComponents = () => {
  const isRegister = useSelector((state: RootState) => state.user.isRegister);
  const isLogin = useSelector((state: RootState) => state.user.isLogin);
  const isForgetPassword = useSelector(
    (state: RootState) => state.user.isForgetPassword
  );
  const isRecoveryPassword = useSelector(
    (state: RootState) => state.user.isRecoveryPassword
  );
  return (
    <>
      {isLogin && <Login />}
      {isRegister && <Register />}
      {isForgetPassword && <ForgetPassword />}
      {isRecoveryPassword && <PasswordRecovery />}
    </>
  );
};

export default LoginComponents;
