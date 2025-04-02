import { Outlet } from "react-router-dom";
import { ReactNode } from "react";
import Header from "../../../layouts/Header/Header";
import Footer from "../../../layouts/Footer/Footer";
import ScrollToTopOnPageChange from "../../ScrollToTopOnPageChange";

const MainRoot = (): ReactNode => {
  return (
    <div>
      <ScrollToTopOnPageChange />
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default MainRoot;
