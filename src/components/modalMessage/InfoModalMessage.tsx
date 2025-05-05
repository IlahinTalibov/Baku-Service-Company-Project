// components/modal/InfoModalComponent.tsx
import { Modal } from "antd";
import styles from "./InfoModalCompanent.module.scss";

interface InfoModalProps {
    message: string;
    title: string;
    okText: string;
    loginText: string;
}

const InfoModalComponent = ({ message, title, okText, loginText }: InfoModalProps) => {
    Modal.warning({
        title: title,
        content: (
            <div className={styles.ModalErrorLogout}>
                <p>{message}</p>
                <div>
                    <button
                        onClick={() => (window.location.href = "/login")}
                        style={{
                            color: "blue",
                            cursor: "pointer",
                            border: "none",
                            background: "none",
                        }}
                    >
                        {loginText}
                    </button>
                </div>
            </div>
        ),
        okText: okText,
        onOk() { },
    });

    return null;
};

export default InfoModalComponent;
