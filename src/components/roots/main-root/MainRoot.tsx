import { Outlet } from "react-router-dom";
import { ReactNode } from "react";
import Header from "../../../layouts/Header/Header";
import Footer from "../../../layouts/Footer/Footer";

const MainRoot = (): ReactNode => {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default MainRoot;
