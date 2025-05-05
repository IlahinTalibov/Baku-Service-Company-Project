import { Modal } from "antd";

interface SuccessModalProps {
    message: string;
    title: string;
    okText?: string;
}

const SuccessModalMessage = ({
    message,
    title,
    okText = "OK",
}: SuccessModalProps) => {
    Modal.success({
        title,
        content: message,
        okText,
    });
};

export default SuccessModalMessage;
