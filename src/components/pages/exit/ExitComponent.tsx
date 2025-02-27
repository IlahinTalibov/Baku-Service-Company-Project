import React from "react";
import ModalComponent from "../../ui/modal-component/ModalComponent";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Exit.module.scss";

export default function ExitComponent() {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <ModalComponent title={""}>
      <div className={styles.exit_container}>
        <p>Hesabdan çıxmaq istəyirsiz?</p>

        <div className={styles.buttons_container}>
          <Link to="/login" className={styles.logout_btn}>
            Hesabdan çıx
          </Link>
          <button onClick={handleGoBack}>Ləğv et</button>
        </div>
      </div>
    </ModalComponent>
  );
}
