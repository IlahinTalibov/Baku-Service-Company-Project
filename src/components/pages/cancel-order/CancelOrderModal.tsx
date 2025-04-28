import React from "react";
import ModalComponent from "../../ui/modal-component/ModalComponent";
import styles from "./CancelOrder.module.scss";
import { Link } from "react-router-dom";
import SuccessIcon from "../../../assets/images/SuccessIcon.svg";

export default function CancelOrderModal() {
  return (
    <ModalComponent title={""}>
      <div className={styles.cancel_order_container}>
        <div className={styles.result_modal_container}>
          <div className={styles.payment_icon}>
            <img src={SuccessIcon} alt="" />
          </div>

          <div>
            <p className={styles.title} style={{ marginBottom: "8px" }}>
              Sifariş ləğv edildi!
            </p>

            <p>Baku Servis Company-nı seçdiyiniz üçün təşəkkür edirik!</p>
          </div>

          <Link className={styles.payment_done_btn} to={"/"}>
            {"Ana səhifəyə qayıt"}
          </Link>
        </div>
      </div>
    </ModalComponent>
  );
}
