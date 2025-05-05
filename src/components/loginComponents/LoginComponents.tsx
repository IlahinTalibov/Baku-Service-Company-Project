import Login from "../login/Login";
import Register from "../register/Register";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import ForgetPassword from "../forget-password/ForgetPassword";
import { setIsRecoveryPassword } from "../../redux/Slices/userSlice";
import PasswordRecovery from "../password-recovery/PasswordRecovery";
import { setIsOtpVerified } from "../../redux/Slices/userSlice";
import OtpVerify from "../otp-verify/OtpVerify";
import ChangePasswordForm from "../change-password/ChangePassword";
const LoginComponents = () => {
  const isRegister = useSelector((state: RootState) => state.user.isRegister);
  const isLogin = useSelector((state: RootState) => state.user.isLogin);
  const isForgetPassword = useSelector(
    (state: RootState) => state.user.isForgetPassword
  );
  const isRecoveryPassword = useSelector(
    (state: RootState) => state.user.isRecoveryPassword
  );
  const isOtpVerified = useSelector(
    (state: RootState) => state.user.isOtpVerified
  );
 
  const isChangePassword = useSelector(
    (state: RootState) => state.user.isChangePassword
  );
  return (
    <>
      {isLogin && <Login />}
      {isRegister && <Register />}
      {isForgetPassword && <ForgetPassword />}
      {isRecoveryPassword && <PasswordRecovery />}
      {isOtpVerified && <OtpVerify/>}
      {isChangePassword && <ChangePasswordForm/>}
    </>
  );
};

export default LoginComponents;
