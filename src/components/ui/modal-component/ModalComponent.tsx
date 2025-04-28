import React from "react";
import styles from "./ModalComponent.module.scss";
import CloseIcon from "../../../assets/images/login/CloseButton.png";
import { useNavigate } from "react-router-dom";

interface ModalComponetnProps {
  title: string;
  subTitle?: string;
  children: React.ReactNode;
}

export default function ModalComponent({
  title,
  subTitle,
  children,
}: ModalComponetnProps) {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className={styles.container}>
      <div className={styles.row}>
        <div className={styles.content}>
          <div className={styles.header}>
            <h2>{title}</h2>

            {title && (
              <button onClick={handleGoBack}>
                <img src={CloseIcon} alt="CloseIcon" />
              </button>
            )}
          </div>

          {subTitle && <span>{subTitle}</span>}
          <div className={styles.children_container}>{children}</div>
        </div>
      </div>
    </div>
  );
}
