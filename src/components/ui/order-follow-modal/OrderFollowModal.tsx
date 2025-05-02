import React from "react";
import styles from "./OrderFollowModal.module.scss";
import CloseIcon from "../../../assets/images/login/CloseButton.png";
import PackageIcon from "../../../assets/images/order-history/Package.svg";
import LockIcon from "../../../assets/images/order-history/Lock.svg";
import Traking from "../../../assets/images/order-history/traking.svg";
import TrakingRed from "../../../assets/images/order-history/trakingRed.svg";
import TrakingGreen from "../../../assets/images/order-history/trakingGreen.svg";
// import { Link, useNavigate } from "react-router-dom";
import CancelOrderComponent from "../../pages/cancel-order/CancelOrderComponent";
import { formatDate } from "../../../extentions/date";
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
  statusDetail: {
    status: number;
    id: number;
    fin: string;
    order_code: string;
    status_history: never[];
  };
  isFollowOrderModal: boolean;
  setIsModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
  orderType: "default" | "service" | "accessory";
  setReload: (value: boolean) => void;
}

export default function OrderFollowModal({
  statusDetail,
  isFollowOrderModal,
  setIsModalVisible,
  orderType,
  setReload,
}: OrderFollowModalProps) {
  const [isConfirmModalVisible, setIsConfirmModalVisible] =
    React.useState(false);
  return (
    <>
      {isFollowOrderModal && (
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
              {statusDetail.status !== 5 && statusDetail.status !== 4 && (
                <div
                  className={styles.cancel_order_btn}
                  onClick={() => {
                    setIsConfirmModalVisible(true);
                    setIsModalVisible(false);
                  }}
                >
                  <img src={CloseIcon} width={24} alt="" />
                  <span>Sifarişi ləğv et</span>
                </div>
              )}
            </div>

            <div>
              <h2>Sifarişinizi izləyin</h2>

              <div className={styles.steps_container}>
                {statusDetail.status_history.map((step: any, index) => (
                  <div key={index} className={styles.step_item_line}>
                    <div className={styles.step_item}>
                      <div className={styles.step_label}>
                        {step.status_name}
                      </div>

                      {step.status_id !== 5 && step.status_id !== 3 && (
                        <img src={TrakingGreen} alt="traking" />
                      )}
                      {/* {step.status_id === "current" && (
                        <img src={Traking} alt="traking" />
                      )} */}
                      {(step.status_id === 5 || step.status_id === 3) && (
                        <img src={TrakingRed} alt="traking" />
                      )}

                      <div className={styles.step_label_date_cont}>
                        <div className={styles.step_label}>{step.label}</div>
                        <div className={styles.step_date}>
                          {formatDate(step.changed_at)}
                        </div>
                      </div>
                    </div>

                    {index !== statusDetail.status_history.length - 1 && (
                      <div className={styles.step_line}></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      {isConfirmModalVisible && (
        <div className={styles.confirm_modal}>
          <CancelOrderComponent
            orderId={statusDetail.id}
            orderType={orderType}
            setIsModalVisible={setIsConfirmModalVisible}
            setReload={setReload}
          />
        </div>
      )}
    </>
  );
}
