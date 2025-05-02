import { Link, useLocation } from "react-router-dom";
import styles from "./Footer.module.scss";
import Button from "../../components/shared/Button/MainButton";
import footer_links from "../../constants/footerLinks";
import light_logo from "../../assets/images/footer/icons/logo_footer.svg";
import faceb from "../../assets/images/footer/icons/facebook.svg";
import insta from "../../assets/images/footer/icons/insta.svg";
import wp from "../../assets/images/footer/icons/whatsapp.svg";
import phone_footer from "../../assets/images/footer/icons/phone_footer.svg";
import { useEffect, useState } from "react";
import HomeServices from "../../pages/home/homeService/HomeService";
import { getTranslations } from "../../redux/Slices/dictionarySlice";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { useAppDispatch } from "../../hooks/hook";
// import path from "path";

interface Partner {
  id: number;
  name: string;
  logo: string;
}
const Footer = () => {
  const [allPartners, setAllPartners] = useState<Partner[]>([]);
  const location = useLocation();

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



  // ////////
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );

  const footer_links = [
    {
      category: "Məlumatlar",
      items: [
        {
          name: translations.blog,
          path: "blog",
        },
        {
          name: translations.campaigns,
          path: "campaigns",
        },
        {
          name: translations.news,
          path: "",
        },
        {
          name: translations.warrantyTerms,
          path: "warrantyTerms",
        },
      ],
    },
    {
      category: "Gizlilik",
      items: [
        {
          name: translations.services,
          path: "services",
        },
        {
          name: translations.videoTutorials,
          path: "videoTutorials",
        },
        {
          name: translations.career,
          path: "career",
        },
        {
          name:translations.news,
          path:"news"
        }
      ],
    },
    {
      category: "Haqqımızda",
      items: [
        {
          name: translations.contact,
          path: "",
        },
        // {
        //   name: "Ünvanlar",
        //   path: "",
        // },
        {
          name: translations.about_us,
          path: "about",
        },
        {
          name: translations.products,
          path: "products",
        },
      ],
    },
  ];

  const dispatch_ = useAppDispatch();

  useEffect(() => {
    dispatch_(getTranslations());
  }, [dispatch_]);


  return (
    <footer id={styles.footer}>
      {location.pathname === "/" && (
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
      )}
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
                <h2 className={styles.category_title}>{translations?.informations}</h2>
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
                <h2 className={styles.category_title}>
                  {translations.security}
                </h2>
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
                <h2 className={styles.category_title}>{translations?.about_us}</h2>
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
