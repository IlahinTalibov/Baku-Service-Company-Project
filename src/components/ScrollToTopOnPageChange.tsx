import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTopOnPageChange() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Daha etibarlı versiya:
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }, 0);
  }, [pathname]);

  return null;
}

export default ScrollToTopOnPageChange;