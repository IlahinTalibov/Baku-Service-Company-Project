import React from "react";
import style from "./errorPage.module.scss";

interface ErrorType {
  errorCode?: string;
  errorMessage?: string;
}
const ErrorPage: React.FC<ErrorType> = ({ errorCode, errorMessage }) => {
  return (
    <div className={style.errorContainer}>
      <div className={style.errorContentContainer}>
        <h2 className={style.errorCode}>{errorCode ? errorCode : "404"}</h2>
        <p className={style.errorText}>
          {errorMessage ? errorMessage : "Error message"}
        </p>
      </div>
    </div>
  );
};

export default ErrorPage;
