import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./ErrorPage.module.scss";
import Header from "../../layouts/Header/Header";
import Footer from "../../layouts/Footer/Footer";

const ErrorPage: React.FC = () => {
  useEffect(() => {
    const root = document.documentElement;

    const updateLightEffect = (e: MouseEvent) => {
      const mouseX = e.clientX / window.innerWidth;
      const mouseY = e.clientY / window.innerHeight;

      root.style.setProperty("--X", `${mouseX * 100}%`);
      root.style.setProperty("--Y", `${mouseY * 100}%`);
    };

    document.body.addEventListener("mousemove", updateLightEffect);
    return () => {
      document.body.removeEventListener("mousemove", updateLightEffect);
    };
  }, []);

  return (
    <>
      <div className={styles.errorPageContainer}>
        <div className={styles.errorMessageContainer}>
          <h1 className={styles.errorTitle}>404</h1>
          <p className={styles.errorSubtitle}>Səhifə tapılmadı</p>

          <Link to="/" className={styles.homeLink}>
            Əsas səhifəyə qayıt
          </Link>
        </div>
      </div>
    </>
  );
};

export default ErrorPage;
