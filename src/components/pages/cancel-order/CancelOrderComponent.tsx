import React, { useState } from "react";
import styles from "./CancelOrder.module.scss";
import InputComponent from "../../input/InputComponent";
import CancelOrderModal from "./CancelOrderModal";
import OrderServices from "../../../pages/order/orderServices/orderServices";

interface CancelOrderComponentProps {
  orderId: number;
  orderType: "default" | "service" | "accessory";
  setIsModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
  setReload: (value: boolean) => void;
}

const reasonData = [
  { text: "Yanlış məhsul seçdim" },
  { text: "Daha sonra sifariş edəcəm" },
  { text: "Qiymət uyğun deyil" },
  { text: "Başqa yerdən alacam" },
  { text: "Digər səbəb" },
];

export default function CancelOrderComponent({
  orderId,
  orderType,
  setIsModalVisible,
  setReload,
}: CancelOrderComponentProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [otherReason, setOtherReason] = useState<string>("");
  const [step, setStep] = useState<"initial" | "reason" | "success">("initial");
  const [errMessage, setErrMessage] = useState("");
  const handleCancel = async () => {
    if (selectedIndex === null) {
      setErrMessage("Zəhmət olmasa, ləğv səbəbini seçin.");
      return;
    }

    const reason =
      selectedIndex === reasonData.length - 1
        ? otherReason.trim()
        : reasonData[selectedIndex].text;

    if (!reason) {
      setErrMessage("Zəhmət olmasa, səbəbi qeyd edin.");
      return;
    }

    try {
      if (orderType === "default") {
        await OrderServices.cancelOrder(orderId, reason);
      } else if (orderType === "service") {
        await OrderServices.cancelServiceOrder(orderId, reason);
      } else if (orderType === "accessory") {
        await OrderServices.cancelAccessoryOrder(orderId, reason);
      }

      setReload(true);
      setStep("success");
      setTimeout(() => {
        setIsModalVisible(false);
      }, 1500);
    } catch (error) {
      console.error("Sifariş ləğv edilərkən xəta baş verdi:", error);
    }
  };

  if (step === "success") {
    return (
      <div className={styles.modal_overlay}>
        <CancelOrderModal />
      </div>
    );
  }

  return (
    <div className={styles.modal_overlay}>
      {step === "reason" ? (
        <div className={styles.reason_container}>
          <div className={styles.buttons_container}>
            {reasonData.map((item, index) => (
              <button
                key={index}
                className={styles.cancelReasonBtn}
                onClick={() => setSelectedIndex(index)}
              >
                <div className={styles.checkBoxImg}>
                  {selectedIndex === index && (
                    <span className={styles.checkedCircle}></span>
                  )}
                </div>

                {item.text}
              </button>
            ))}
            <p style={{ fontSize: "12px", fontWeight: "500", color: "red" }}>
              {errMessage}
            </p>
          </div>

          {selectedIndex === reasonData.length - 1 && (
            <InputComponent
              label="Digər"
              type="text"
              name="cancelReason"
              placeholder="Səbəbi qeyd edin"
              onChange={(e) => setOtherReason(e.target.value)}
              value={otherReason}
            />
          )}

          <button className={styles.cancel_btn} onClick={handleCancel}>
            Ləğv et
          </button>
        </div>
      ) : (
        <div className={styles.cancel_order_container}>
          <div className={styles.header_container}>
            <p className={styles.title}>Sifarişi ləğv et</p>
            <span>
              Sifariş kuriyerə təhvil verildikdən sonra ləğv etmək mümkün deyil
            </span>
          </div>

          <div className={styles.buttons_container}>
            <button
              onClick={() => setStep("reason")}
              className={styles.cancel_btn}
            >
              Ləğv et
            </button>

            <button
              onClick={() => setIsModalVisible(false)}
              className={styles.go_back_btn}
            >
              Geri qayıt
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
