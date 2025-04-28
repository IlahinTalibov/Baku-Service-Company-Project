import React, { useState } from "react";
import ModalComponent from "../../ui/modal-component/ModalComponent";
import styles from "./CompleteOrder.module.scss";
import ErrorIcon from "../../../assets/images/ErrorIcon.svg";
import SuccessIcon from "../../../assets/images/SuccessIcon.svg";
import { Link } from "react-router-dom";

const paymentType = [
  // { typeName: "Apple pay" },
  // { typeName: "Google pay" },
  // { typeName: "Kart ilə" },
  // { typeName: "Köçürmə" },
  { typeName: "Nagd Odenis" },
];

export default function CompleteOrderComponent() {
  const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
  const [isPaymentTypeSelected, setIsPaymentTypeSelected] = useState(false);

  return (
    <ModalComponent title={""}>
      <div className={styles.paymetn_container}>
        {isPaymentTypeSelected ? (
          <>
            <div className={styles.payment_icon}>
              <img src={isPaymentSuccess ? SuccessIcon : ErrorIcon} alt="" />
            </div>

            <div>
              <p style={{ marginBottom: "8px" }}>
                {isPaymentSuccess
                  ? "Sifarişiniz uğurla tamamlandı."
                  : "Ödəniş uğursuz oldu!"}
              </p>

              <span>
                {isPaymentSuccess
                  ? "Baku Servis Company-nı seçdiyiniz üçün təşəkkür edirik!"
                  : "Bütün məlumatlarınızı zəhmət olmasa diqqətlə doldurun."}
              </span>
            </div>

            <Link
              className={styles.payment_done_btn}
              to={isPaymentSuccess ? "/" : "/basket"}
            >
              {isPaymentSuccess ? "Ana səhifəyə qayıt" : "Səbətə dön"}
            </Link>
          </>
        ) : (
          <>
            <p>Ödəniş növü</p>

            <div className={styles.buttons_container}>
              {paymentType?.map((item) => (
                <button
                  onClick={() => setIsPaymentTypeSelected(true)}
                  className={styles.payment_item}
                >
                  {item.typeName}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </ModalComponent>
  );
}
