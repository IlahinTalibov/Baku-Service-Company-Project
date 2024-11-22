import { Link } from "react-router-dom";
import styles from "./Footer.module.scss";
import Button from "../../components/shared/Button/MainButton";
import footer_links from "../../constants/footerLinks";
import light_logo from "../../assets/images/site-logo/light_logo.png";
import faceb from "../../assets/images/footer/icons/facebook.svg";
import insta from "../../assets/images/footer/icons/insta.svg";
import wp from "../../assets/images/footer/icons/whatsapp.svg";
const Footer = () => {
  return (
    <footer id={styles.footer}>
      <div className={styles.footer_top}>
        <div className="container">
          <div className={styles.footer_top_content}>
            <div className={styles.subscribe_us}>
              <p className={styles.subscribe_title}>
                Etibarlı xidmət tərəfdaşınız
              </p>
              <form action="" className={styles.subscribe_form}>
                <div className={styles.input_control}>
                  <input
                    type="email"
                    name=""
                    id=""
                    placeholder="E-poçt"
                    required
                  />
                </div>
                <div className={styles.form_btn}>
                  <Button
                    text="Abunə ol"
                    className={styles.subscribe_btn}
                  ></Button>
                </div>
              </form>
            </div>
            <div className={styles.footer_navlinks}>
              <div className={styles.category}>
                <h2 className={styles.category_title}>Vakansiyalar</h2>
                <ul className={styles.navlinks_lists}>
                  {footer_links
                    .find((section) => section.category === "Vakansiyalar")
                    ?.items.map((item, idx) => (
                      <li key={idx} className={styles.nav_item}>
                        <Link className={styles.footer_link} to={item.path}>
                          {item.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
              <div className={styles.category}>
                <h2 className={styles.category_title}>Vakansiyalar</h2>
                <ul className={styles.navlinks_lists}>
                  {footer_links
                    .find((section) => section.category === "Vakansiyalar")
                    ?.items.map((item, idx) => (
                      <li key={idx} className={styles.nav_item}>
                        <Link className={styles.footer_link} to={item.path}>
                          {item.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
              <div className={styles.category}>
                <h2 className={styles.category_title}>Vakansiyalar</h2>
                <ul className={styles.navlinks_lists}>
                  {footer_links
                    .find((section) => section.category === "Vakansiyalar")
                    ?.items.map((item, idx) => (
                      <li key={idx} className={styles.nav_item}>
                        <Link className={styles.footer_link} to={item.path}>
                          {item.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.footer_bottom}>
        <div className="container">
          <div className={styles.footer_bottom_content}>
            <div className={styles.footer_logo}>
              <img src={light_logo} alt="logo" />
            </div>
            <div className={styles.smedia_rights}>
              <div className={styles.social_media}>
                <div className={styles.icon_box}>
                  <img src={wp} alt="" />
                </div>
                <div className={styles.icon_box}>
                  <img src={insta} alt="" />
                </div>
                <div className={styles.icon_box}>
                  <img src={faceb} alt="" />
                </div>
              </div>
              <div className={styles.copy_rights}>
                <p>
                  Bütün hüquqlar qorunur. Sayt Soft Digiital tərəfindən
                  hazırlanıb.
                </p>
                <p>© Baku Service Comp 2024</p>
                  <a href="/">Zəmanət şətləri</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
