import styles from "./CancelOrder.module.scss";
import { useNavigate } from "react-router-dom";
import SuccessIcon from "../../../assets/images/SuccessIcon.svg";

export default function CancelOrderModal() {
  const navigate = useNavigate();

  return (
    <div className={styles.modal_overlay}>
      <div className={styles.cancel_order_container}>
        <div className={styles.result_modal_container}>
          <div className={styles.payment_icon}>
            <img src={SuccessIcon} alt="Success" />
          </div>

          <div>
            <p className={styles.title} style={{ marginBottom: "8px" }}>
              Sifariş ləğv edildi!
            </p>
            <p>Baku Servis Company-nı seçdiyiniz üçün təşəkkür edirik!</p>
          </div>

          <button
            className={styles.payment_done_btn}
            onClick={() => navigate(-1)} // əvvəlki səhifəyə qaytarır
          >
            Geri qayıt
          </button>
        </div>
      </div>
    </div>
  );
}
