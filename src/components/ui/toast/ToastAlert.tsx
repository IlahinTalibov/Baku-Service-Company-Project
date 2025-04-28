import React, { useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface ToastAlertProps {
  message: string;
  type?: "success" | "error" | "info" | "warning";
}

const ToastAlert: React.FC<ToastAlertProps> = ({ message, type = "info" }) => {
  const showToast = () => {
    const toastId = `toast-${new Date().getTime()}`;

    switch (type) {
      case "success":
        toast.success(message, { toastId });
        break;
      case "error":
        toast.error(message, { toastId });
        break;
      case "info":
        toast.info(message, { toastId });
        break;
      case "warning":
        toast.warning(message, { toastId });
        break;
      default:
        toast(message, { toastId });
    }
  };

  useEffect(() => {
    showToast();
  }, [message, type]);

  return (
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      closeOnClick={true}
      pauseOnHover={true}
    />
  );
};

export default ToastAlert;
