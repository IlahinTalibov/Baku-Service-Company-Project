import { Modal } from 'antd';
import { ReactNode, useEffect } from 'react';

type ModalMessageProps = {
  type?: 'success' | 'error' | 'warning' | 'info';
  title: string;
  okText?: string;
  onOk?: () => void;
  children: ReactNode; 
};

const ModalMessage = ({ type = 'info', title, okText, onOk, children }: ModalMessageProps) => {
  useEffect(() => {
    const modalFn = {
      success: Modal.success,
      error: Modal.error,
      warning: Modal.warning,
      info: Modal.info,
    }[type];

    modalFn({
      title,
      content: children,
      okText,
      onOk,
    });
  }, [type, title, okText, onOk, children]);

  return null;
};

export default ModalMessage;
