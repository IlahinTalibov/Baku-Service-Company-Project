import React, { useState } from "react";
import ModalComponent from "../../ui/modal-component/ModalComponent";
import { useNavigate } from "react-router-dom";
import styles from "./CancelOrder.module.scss";
import InputComponent from "../../input/InputComponent";
import CancelOrderModal from "./CancelOrderModal";

const reasonData = [
  { text: "Yalnış məhsul seçdim" },
  { text: "Daha sonra sifariş edəcəm" },
  { text: "Daha sonra sifariş edəcəm" },
  { text: "Daha sonra sifariş edəcəm" },
  { text: "Daha sonra sifariş edəcəm" },
];

export default function CancelOrderComponent() {
  const navigate = useNavigate();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isCancelReasonVisible, setIsCancelReasonVisible] = useState(false);

  const [resultModal, setResultModal] = useState(false);

  const handleGoBack = () => {
    navigate(-1);
  };

  return resultModal ? (
    <CancelOrderModal />
  ) : (
    <ModalComponent
      title={isCancelReasonVisible ? "Sifarişi ləğv etmə səbəbi" : ""}
      subTitle={
        isCancelReasonVisible ? " Sifariş ləğv etmə səbəbini qeyd edin." : ""
      }
    >
      {isCancelReasonVisible ? (
        <div className={styles.reason_container}>
          <div className={styles.buttons_container}>
            {reasonData?.map((item, index) => (
              <button className={styles.cancelReasonBtn}>
                <div
                  className={styles.checkBoxImg}
                  onClick={() => setSelectedIndex(index)}
                >
                  {selectedIndex === index && (
                    <span
                      style={{
                        width: 18,
                        height: 18,
                        background: "#000",
                        borderRadius: 9999,
                      }}
                    ></span>
                  )}
                </div>
                {item.text}
              </button>
            ))}
          </div>

          <InputComponent
            label="Digər"
            type="text"
            name="name"
            placeholder="Səbəbi qeyd edin"
            onChange={() => {}}
          />

          <button
            onClick={() => setResultModal(true)}
            className={styles.cancel_btn}
          >
            Ləğv et
          </button>
        </div>
      ) : (
        <div className={styles.cancel_order_container}>
          <div className={styles.header_container}>
            <p className={styles.title}>Sifarişi ləğv et</p>
            <span>
              Sifariş kuriyerə təhvil verildikdən sonra ləğv etmək mükün deyil
            </span>
          </div>

          <div className={styles.buttons_container}>
            <button
              onClick={() => setIsCancelReasonVisible(true)}
              className={styles.cancel_btn}
            >
              Ləğv et
            </button>

            <button onClick={handleGoBack} className={styles.go_back_btn}>
              Geri qayıt
            </button>
          </div>
        </div>
      )}
    </ModalComponent>
  );
}
