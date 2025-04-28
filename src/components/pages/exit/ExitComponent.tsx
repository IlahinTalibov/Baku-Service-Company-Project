import React, { useState, useEffect } from "react";
import ModalComponent from "../../ui/modal-component/ModalComponent";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Exit.module.scss";
import { useDispatch } from "react-redux";
import { setIsUser } from "../../../redux/Slices/userSlice";
import LoadingComponent from "../../LodingComponent/LoadingComponent";
import LoginService from "../../../pages/login/loginService/LoginService";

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
        localStorage.removeItem("BscToken");
        navigate("/login");
    } catch (err) {
      setLoading(false);
      console.log(err, "logout error");
    }finally{
      setLoading(false);
    }
  };

  return (
    <ModalComponent title={""}>
      {loading ? <LoadingComponent /> : null}
      <div className={styles.exit_container}>
        <p>Hesabdan çıxmaq istəyirsiz?</p>
        <div className={styles.buttons_container}>
          <li onClick={LogOut} className={styles.logout_btn}>
            Hesabdan çıx
          </li>
          <button onClick={handleGoBack}>Ləğv et</button>
        </div>
      </div>
    </ModalComponent>
  );
}
