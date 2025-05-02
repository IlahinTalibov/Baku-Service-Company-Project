import React from "react";
import styles from "./OrderFollowModal.module.scss";
import CloseIcon from "../../../assets/images/login/CloseButton.png";
import PackageIcon from "../../../assets/images/order-history/Package.svg";
import LockIcon from "../../../assets/images/order-history/Lock.svg";
import Traking from "../../../assets/images/order-history/traking.svg";
import TrakingRed from "../../../assets/images/order-history/trakingRed.svg";
import TrakingGreen from "../../../assets/images/order-history/trakingGreen.svg";
import { Link, useNavigate } from "react-router-dom";
import OrderServices from "../../../pages/order/orderServices/orderServices";

interface Step {
  label: string;
  date: string;
  status: "completed" | "current" | "canceled";
}

const steps: Step[] = [
  { label: "Sifariş qeydə alındı", date: "20.06.2024", status: "completed" },
  { label: "Usta yoldadır", date: "20.06.2024", status: "completed" },
  { label: "Təmir prosesi", date: "20.06.2024", status: "completed" },
  { label: "Təmir olundu", date: "20.06.2024", status: "current" },
  { label: "Sifariş ləğv olundu", date: "20.06.2024", status: "canceled" },
];

interface OrderFollowModalProps {
  statusDetail: { status: number; id: number; fin: string; order_code: string };
  setIsModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
  orderType: "default" | "service" | "accessory";
  onCancelOrder?: (orderId: number) => void;
}

export default function OrderFollowModal({
  statusDetail,
  setIsModalVisible,
  orderType,
  onCancelOrder
}: OrderFollowModalProps) {
  // const navigate = useNavigate();
  const hanleCancelOrder = async () => {
    try {
      if (orderType === "default") {
        await OrderServices.cancelOrder(statusDetail.id);
      } else if (orderType === "service") {
        await OrderServices.cancelServiceOrder(statusDetail.id);
      } else if (orderType === "accessory") {
        await OrderServices.cancelAccessoryOrder(statusDetail.id);
      }
      setIsModalVisible(false);
    } catch (error) {
      console.error("Sifarişi ləğv etmək alınmadı", error);
    }
    // navigate("/cancelOrder");
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.container}>
        <div className={styles.display_flex}>
          <h2>Xidmət sifarişinin detalları</h2>

          <button onClick={() => setIsModalVisible(false)}>
            <img src={CloseIcon} alt="" />
          </button>
        </div>

        <div className={styles.detail_container}>
          <div className={styles.display_flex} style={{ gap: "60px" }}>
            <div className={styles.icon_text_container}>
              <img src={PackageIcon} alt="" />

              <div>
                <p>Sifarişin kodu</p>
                <p>{statusDetail.order_code}</p>
              </div>
            </div>
            {statusDetail.fin && (
              <div className={styles.icon_text_container}>
                <img src={LockIcon} alt="" />

                <div>
                  <p>Fin kod</p>
                  <p>{statusDetail.fin}</p>
                </div>
              </div>
            )}
          </div>
          {statusDetail.status !== 5 && (
            <div className={styles.cancel_order_btn} onClick={hanleCancelOrder}>
              <img src={CloseIcon} width={24} alt="" />
              <span>Sifarişi ləğv et</span>
            </div>
          )}
        </div>

        <div>
          <h2>Sifarişinizi izləyin</h2>

          <div className={styles.steps_container}>
            {steps.map((step, index) => (
              <div key={index} className={styles.step_item_line}>
                <div className={styles.step_item}>
                  <div className={styles.step_label}>{step.label}</div>

                  {step.status === "completed" && (
                    <img src={TrakingGreen} alt="traking" />
                  )}
                  {step.status === "current" && (
                    <img src={Traking} alt="traking" />
                  )}
                  {step.status === "canceled" && (
                    <img src={TrakingRed} alt="traking" />
                  )}

                  <div className={styles.step_label_date_cont}>
                    <div className={styles.step_label}>{step.label}</div>
                    <div className={styles.step_date}>{step.date}</div>
                  </div>
                </div>

                {index < steps.length - 1 && (
                  <div className={styles.step_line}></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
