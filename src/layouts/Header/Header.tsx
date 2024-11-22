import styles from "./Header.module.scss";
import call_icon from "../../assets/images/header/icons/call.svg";
import lang_icon from "../../assets/images/header/icons/globe.svg";
import search_icon from "../../assets/images/header/icons/search.svg";
import heart_icon from "../../assets/images/header/icons/heart.svg";
import basket_icon from "../../assets/images/header/icons/basket.svg";
import logo from "../../assets/images/site-logo/logo.png";
import { navigation } from "../../constants/navigations.constant";
import { Link } from "react-router-dom";
import Button from "../../components/shared/Button/MainButton";
const Header = () => {
  return (
    <header id={styles.header}>
      <div className={styles.header_top}>
        <div className="container">
          <div className={styles.header_top_content}>
            <div className={styles.header_end}>
              <img src={call_icon} alt="call" />
              <p className={styles.end_text}>+991</p>
            </div>
            <div className={styles.header_top_content}>
              <div className={styles.header_end}>
                <img src={lang_icon} alt="language" />
                <p className={styles.end_text}>AZ</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.header_bottom}>
        <div className="container">
          <div className={styles.header_bottom_content}>
            <div>
              <img src={logo} alt="logo" />
            </div>
            <div className={styles.navbar}>
              <ul className={styles.navlink_lists}>
                {navigation.map((nav, i) => (
                  <li key={i} className={styles.nav_list}>
                    <Link className={styles.link} to={nav.path}>
                      {nav.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.header_bottom_end}>
              <div className={styles.functional_icons}>
                <div className={styles.icon_box}>
                  <img src={search_icon} alt="search" />
                </div>
                <div className={styles.icon_box}>
                  <img src={heart_icon} alt="heart" />
                </div>
                <div className={styles.icon_box}>
                  <img src={basket_icon} alt="basket" />
                </div>
              </div>
              <div className={styles.header_login_btn}>
                <Button text="Daxil ol" className={styles.login_btn}></Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
