import React from "react";
import styles from "./OrderFollowModal.module.scss";
import CloseIcon from "../../../assets/images/login/CloseButton.png";
import PackageIcon from "../../../assets/images/order-history/Package.svg";
import LockIcon from "../../../assets/images/order-history/Lock.svg";
import order_track_arrow from "../../../assets/images/order-history/order_track_arrow.svg";
import CancelOrderComponent from "../../pages/cancel-order/CancelOrderComponent";
import { formatDate } from "../../../extentions/date";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";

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
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
  return (
    <>
      {isFollowOrderModal && (
        <div className={styles.overlay}>
          <div className={styles.container}>
            <div className={styles.display_flex}>
              <h2>{translations?.order_detail}</h2>

              <button onClick={() => setIsModalVisible(false)}>
                <img src={CloseIcon} alt="" />
              </button>
            </div>

            <div className={styles.detail_container}>
              <div className={styles.display_flex} style={{ gap: "60px" }}>
                <div className={styles.icon_text_container}>
                  <img src={PackageIcon} alt="" />

                  <div>
                    <p>{translations?.order_code}</p>
                    <p>{statusDetail.order_code}</p>
                  </div>
                </div>
                {statusDetail.fin && (
                  <div className={styles.icon_text_container}>
                    <img src={LockIcon} alt="" />

                    <div>
                      <p>{translations?.fin}</p>
                      <p>{statusDetail.fin}</p>
                    </div>
                  </div>
                )}
              </div>
              {statusDetail.status === 1 && (
                <div
                  className={styles.cancel_order_btn}
                  onClick={() => {
                    setIsConfirmModalVisible(true);
                    setIsModalVisible(false);
                  }}
                >
                  <img src={CloseIcon} width={24} alt="" />
                  <span>{translations?.cancel_order}</span>
                </div>
              )}
            </div>

            <div>
              <h2>{translations?.follow_order}</h2>

              <div className={styles.steps_container}>
                {statusDetail.status_history.map((step: any, index) => (
                  <div key={index} className={styles.step_item_line}>
                    <div className={styles.step_item}>
                      <div className={styles.step_label}>
                        {step.status_name}
                      </div>

                      <div
                        style={{ backgroundColor: step?.color_code }}
                        className={styles.status_box}
                      >
                        <img src={order_track_arrow} alt="" />
                      </div>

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
