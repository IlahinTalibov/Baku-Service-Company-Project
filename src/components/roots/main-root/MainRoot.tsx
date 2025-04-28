import { Outlet } from "react-router-dom";
import Header from "../../../layouts/Header/Header";
import Footer from "../../../layouts/Footer/Footer";
import ScrollToTopOnPageChange from "../../ScrollToTopOnPageChange";

const MainRoot = (): JSX.Element => {  // ReactNode əvəzinə JSX.Element istifadə edin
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
