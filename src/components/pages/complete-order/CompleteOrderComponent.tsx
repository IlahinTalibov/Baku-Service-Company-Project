import React, { useEffect, useState } from "react";
import ModalComponent from "../../ui/modal-component/ModalComponent";
import styles from "./CompleteOrder.module.scss";
import ErrorIcon from "../../../assets/images/ErrorIcon.svg";
import SuccessIcon from "../../../assets/images/SuccessIcon.svg";
import { Link, useLocation } from "react-router-dom";
import BasketServices from "../../basket/basketService/BasketService";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";

export default function CompleteOrderComponent() {
  const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
  const [isPaymentTypeSelected, setIsPaymentTypeSelected] = useState(false);
  const { state: orderData } = useLocation();
  const translations = useSelector(
    (state: RootState) => state.translations?.data
  );

  const paymentType = [
    // { typeName: "Apple pay" },
    // { typeName: "Google pay" },
    // { typeName: "Kart ilə" },
    // { typeName: "Köçürmə" },
    { typeName: translations?.pay_cash },
  ];
  console.log("orderData", orderData);

  const handleCreateOrder = () => {
    BasketServices.CreateOrder(orderData)
      .then((res) => {
        setIsPaymentTypeSelected(true);
        setIsPaymentSuccess(true);
      })
      .catch((err) => {
        setIsPaymentSuccess(false);
        setIsPaymentTypeSelected(true);
      });
  };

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
                  ? translations?.order_completesd_success
                  : translations?.payment_failed}
              </p>

              <span>
                {isPaymentSuccess
                  ? translations?.thanks_chosing_us
                  : translations?.check_all_data}
              </span>
            </div>

            <Link
              className={styles.payment_done_btn}
              to={isPaymentSuccess ? "/" : "/basket"}
            >
              {isPaymentSuccess
                ? translations?.back_home
                : translations?.back_basket}
            </Link>
          </>
        ) : (
          <>
            <p>{translations?.payment_type}</p>

            <div className={styles.buttons_container}>
              {paymentType?.map((item) => (
                <button
                  onClick={handleCreateOrder}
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
