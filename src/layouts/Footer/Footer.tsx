import { Link } from "react-router-dom";
import styles from "./Footer.module.scss";
import Button from "../../components/shared/Button/MainButton";
import footer_links from "../../constants/footerLinks";
import light_logo from "../../assets/images/footer/icons/logo_footer.svg";
import faceb from "../../assets/images/footer/icons/facebook.svg";
import insta from "../../assets/images/footer/icons/insta.svg";
import wp from "../../assets/images/footer/icons/whatsapp.svg";
import phone_footer from "../../assets/images/footer/icons/phone_footer.svg";
import boschLogo from "../../assets/images/footer/icons/BoschLogo.svg";
import lgLogo from "../../assets/images/footer/icons/lgLogo.svg";
import samsungLogo from "../../assets/images/pages/home/services-section/samsung.png";
import tefalLogo from "../../assets/images/footer/icons/TefalLogo.svg";
import rowentaLogo from "../../assets/images/footer/icons/RowentaLogo.svg";
import moulinexLogo from "../../assets/images/footer/icons/MoulinexLogo.svg";
import { useEffect, useState } from "react";
import HomeServices from "../../pages/home/homeService/HomeService";
interface Partner {
  id: number;
  name: string;
  logo: string;
}
const services_slider: any = [
  {
    id: 0,
    image: boschLogo,
  },
  {
    id: 1,
    image: lgLogo,
  },
  {
    id: 2,
    image: samsungLogo,
  },
  {
    id: 3,
    image: tefalLogo,
  },
  {
    id: 4,
    image: rowentaLogo,
  },
  {
    id: 5,
    image: moulinexLogo,
  },
];

const Footer = () => {
  const [allPartners, setAllPartners] = useState<Partner[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await HomeServices.AllPartners();
        setAllPartners(res.partners);
      } catch (error) {
        console.log(error, " data error");
      }
    };

    fetchData();
  }, []);
  return (
    <footer id={styles.footer}>
      <div className={styles.partners_section}>
        <div className="container">
          <div className={styles.our_partners}>
            <div className={styles.content}>
              <h1 className={styles.partners_title}>
                Dəyərli partniyorlarımız
              </h1>
              <p className={styles.partners_subtitle}>
                Cras quis risus tincidunt Nullam Sed adipiscing ex vel turpis
                dui. libero, placerat volutpat eu tincidunt Cras tincidunt
                ultrices quam nisl. vel faucibus elit sapien tincidunt quis id
                non tortor. diam fringilla
              </p>
            </div>
            <div className={styles.partners}>
              <div className={styles.spare_partners}>
                {allPartners.map(
                  (partner: any, index: number) =>
                    index % 2 === 0 && (
                      <div key={index} className={styles.partner_card}>
                        <img src={partner.logo} alt={`partner-${index}`} />
                      </div>
                    )
                )}
              </div>
              <div className={styles.spare_partners}>
                {allPartners.map(
                  (partner: any, index: number) =>
                    index % 2 !== 0 && (
                      <div key={index} className={styles.partner_card}>
                        <img src={partner.logo} alt={`partner-${index}`} />
                      </div>
                    )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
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
              <div className={styles.footerPhone}>
                <img
                  className={styles.phoneIconFooter}
                  src={phone_footer}
                  alt="call"
                />
                <p className={styles.headerPhone_num}>*991</p>
              </div>
            </div>
            <div className={styles.footer_navlinks}>
              <div className={styles.category}>
                <h2 className={styles.category_title}>Vakansiyalar</h2>
                <ul className={styles.navlinks_lists}>
                  {footer_links
                    .find((section) => section.category === "Məlumatlar")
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
                    .find((section) => section.category === "Gizlilik")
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
                    .find((section) => section.category === "Haqqımızda")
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
