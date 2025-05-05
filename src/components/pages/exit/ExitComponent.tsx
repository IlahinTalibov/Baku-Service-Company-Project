import { useState } from "react";
import ModalComponent from "../../ui/modal-component/ModalComponent";
import { useNavigate } from "react-router-dom";
import styles from "./Exit.module.scss";
import { useDispatch } from "react-redux";
import { setIsUser } from "../../../redux/Slices/userSlice";
import LoadingComponent from "../../LodingComponent/LoadingComponent";
import LoginService from "../../../pages/login/loginService/LoginService";
import { persistor } from "../../../redux/store";
import { clearBasket } from "../../../redux/Slices/BasketSlice";

export default function ExitComponent() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleGoBack = () => {
    navigate(-1);
  };

  const LogOut = async () => {
    setLoading(true);
    try {
      await LoginService.logout();
      dispatch(setIsUser(false));
      dispatch(clearBasket());
      localStorage.removeItem("BscToken");
      await persistor.purge();
      navigate("/login");
    } catch (err) {
      setLoading(false);
      console.log(err, "logout error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalComponent title={""}>
      {loading ? <LoadingComponent /> : null}
      <div className={styles.exit_container}>
        <p>Hesabdan çıxmaq istəyirsiz?</p>
        <div className={styles.buttons_container}>
          <button onClick={LogOut} className={styles.logout_btn}>
            Hesabdan çıx
          </button>
          <button className={styles.cancel_btn} onClick={handleGoBack}>
            Ləğv et
          </button>
        </div>
      </div>
    </ModalComponent>
  );
}
