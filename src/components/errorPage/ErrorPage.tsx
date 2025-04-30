import React from "react";
import style from "./errorPage.module.scss";
import Header from "../../layouts/Header/Header";
import errorimage from '../../assets/images/error/ix_box-open (1).png'
import { Link } from "react-router-dom";
import ContactSection from "../shared/Contact/ContactSection";
import Footer from "../../layouts/Footer/Footer";
interface ErrorType {
  errorCode?: string;
  errorMessage?: string;
}
const ErrorPage: React.FC<ErrorType> = ({ errorCode, errorMessage }) => {
  return (
    <div className={style.errorAllContainer}>
      <Header />
      {/* <div className={style.errorContainer}>
      <div className={style.errorContentContainer}>
        <h2 className={style.errorCode}>{errorCode ? errorCode : "404"}</h2>
        <p className={style.errorText}>
          {errorMessage ? errorMessage : "Error message"}
        </p>
      </div>
    </div> */}
      <div className={style.errorContainer}>
        <h1>Səhifə boşdur</h1>
        <p>Siz formu dolduraraq təmir üçün müraciət edə bilərsiniz. Əməkdaşlarımız qısa zamanda əlaqə saxlayacaq.</p>
        <img src={errorimage} alt="" />
        <Link to="/">Ana Səhifə</Link>
      </div>
      <ContactSection />
      <Footer />
    </div>

  );
};

export default ErrorPage;
