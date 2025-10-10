import { Link, useLocation } from "react-router-dom";
import styles from "./Footer.module.scss";
import Button from "../../components/shared/Button/MainButton";
import light_logo from "../../assets/images/footer/icons/logo_footer.svg";
import faceb from "../../assets/images/footer/icons/facebook.svg";
import insta from "../../assets/images/footer/icons/insta.svg";
import ios from "../../assets/images/qr/iOS.svg";
import android from "../../assets/images/qr/android.svg";
import wp from "../../assets/images/footer/icons/whatsapp.svg";
import phone_footer from "../../assets/images/footer/icons/phone_footer.svg";
import { useEffect, useState } from "react";
import HomeServices from "../../pages/home/homeService/HomeService";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import FooterService from "./footerServices/FooterServices";
interface Partner {
  id: number;
  name: string;
  logo: string;
}
interface SocialItem {
  id: number;
  key: string;
  value: string;
}

const Footer = () => {
  const [allPartners, setAllPartners] = useState<Partner[]>([]);
  const [socialAccounts, setSocialAccount] = useState<SocialItem[]>([]);

  const location = useLocation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await HomeServices.AllPartners();
        setAllPartners(res.partners);
      } catch (error) {}
    };

    fetchData();
  }, []);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await FooterService.AllFooterSocialAccounts();
        setSocialAccount(res.data.data);
      } catch (error) {}
    };

    fetchData();
  }, []);
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
  const footer_links = [
    {
      category: translations?.informations,
      items: [
        {
          name: translations?.blog,
          path: "blog",
        },
        {
          name: translations?.campaigns,
          path: "campaigns",
        },
        // {
        //   name: translations?.news,
        //   path: "/news",
        // },
        {
          name: translations?.videoTutorials,
          path: "videoTutorials",
        },
      ],
    },
    {
      category: translations?.services,
      items: [
        {
          name: translations?.services,
          path: "services",
        },
        {
          name: translations?.apply,
          path: "applyService",
        },
        {
          name: translations?.warrantyTerms,
          path: "warrantyTerms",
        },
      ],
    },
    {
      category: "BSC",
      items: [
        {
          name: translations?.contact,
          path: "/contact",
        },
        {
          name: translations?.about_us,
          path: "about",
        },
        {
          name: translations?.career,
          path: "career",
        },
        {
          name: translations?.privacy_policy,
          path: "privacy-policy",
        },
      ],
    },
  ];

  const whatsapp = socialAccounts.find((item: any) =>
    item.key.toLowerCase().includes("whatsap")
  );
  const instagram = socialAccounts.find((item: any) =>
    item.key.toLowerCase().includes("instagram")
  );
  const facebook = socialAccounts.find((item: any) =>
    item.key.toLowerCase().includes("facebook")
  );

  return (
    <footer id={styles.footer}>
      {location.pathname === "/" && (
        <div className={styles.partners_section}>
          <div className="container">
            <div className={styles.our_partners}>
              <div className={styles.content}>
                <h1 className={styles.partners_title}>
                  {translations.dear_partners}
                </h1>
                <p className={styles.partners_subtitle}>
                  {translations.text_for_partners}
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
                {translations.your_partner}
              </p>
              <form action="" className={styles.subscribe_form}>
                <div className={styles.input_control}>
                  <input
                    type="email"
                    name=""
                    id=""
                    placeholder={translations.email}
                    required
                  />
                </div>
                <div className={styles.form_btn}>
                  <Button
                    text={translations.subscribe}
                    className={styles.subscribe_btn}
                  ></Button>
                </div>
              </form>
              <a href="tel:*991" className={styles.footerPhone}>
                <img
                  className={styles.phoneIconFooter}
                  src={phone_footer}
                  alt="call"
                />
                <p className={styles.headerPhone_num}>*991</p>
              </a>
            </div>
            <div className={styles.footer_navlinks}>
              <div className={styles.category}>
                <h2 className={styles.category_title}>
                  {translations?.informations}
                </h2>
                <ul className={styles.navlinks_lists}>
                  {footer_links
                    .find(
                      (section) =>
                        section.category === translations?.informations
                    )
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
                  {translations.services}
                </h2>
                <ul className={styles.navlinks_lists}>
                  {footer_links
                    .find(
                      (section) => section.category === translations?.services
                    )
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
                <h2 className={styles.category_title}>Baku Service Company </h2>
                <ul className={styles.navlinks_lists}>
                  {footer_links
                    .find((section) => section.category === "BSC")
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
              <Link to={"/"}>
                <img src={light_logo} alt="logo" />
              </Link>
            </div>
            <div className={styles.smedia_rights}>
              {/* <div className={styles.social_media}>
                <div className={styles.icon_box}>
                  <img src={wp} alt="" />
                </div>
                <div className={styles.icon_box}>
                  <img src={insta} alt="" />
                </div>
                <div className={styles.icon_box}>
                  <img src={faceb} alt="" />
                </div>
              </div> */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "justify-between",
                  alignItems: "center",
                  border: "1px solid #ccc",
                  borderRadius: "10px",
                }}
              >
                <div>
                  <p>
                    Scan et, tətbiqi yüklə <br /> yeniliklərdən xəbərdar ol
                  </p>
                </div>
                <div>
                  <img style={{ width: "120px" }} src={ios} alt="ios" />
                  <img style={{ width: "120px" }} src={android} alt="ios" />
                </div>
              </div>
              <div className={styles.social_media}>
                {whatsapp?.value && (
                  <a
                    href={whatsapp.value}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className={styles.icon_box}>
                      <img src={wp} alt="whatsapp" />
                    </div>
                  </a>
                )}
                {instagram?.value && (
                  <a
                    href={instagram.value}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className={styles.icon_box}>
                      <img src={insta} alt="instagram" />
                    </div>
                  </a>
                )}
                {facebook?.value && (
                  <a
                    href={facebook.value}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className={styles.icon_box}>
                      <img src={faceb} alt="facebook" />
                    </div>
                  </a>
                )}
              </div>

              <div className={styles.copy_rights}>
                <p>{translations.copy_right_text}</p>
                <p>© Baku Service Comp 2024</p>
                <a href="/warrantyTerms">{translations.warrantyTerms}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
