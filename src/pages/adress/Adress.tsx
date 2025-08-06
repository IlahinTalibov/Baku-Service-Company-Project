import React, { useEffect, useState } from "react";
import styles from "./adress.module.scss";
import AdressServices from "./adressService/AdressService";
import searchIcon from "../../assets/images/pages/contact/searchIcon.svg";
import location from "../../assets/images/pages/contact/location.svg";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { Link } from "react-router-dom";

function Adress() {
  const [adress, setAdress] = useState<any[]>([]);
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage?.code
  );
  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const response = await AdressServices.getAdress();
        // console.log("Fetched Data:", response);

        if (response?.data && Array.isArray(response.data)) {
          setAdress(response.data);
        } else {
          // console.error("Gələn verilər array deyil:", response);
          setAdress([]);
        }
      } catch (error) {
        // console.error("Şöbələri çəkərkən xəta baş verdi:", error);
      }
    };

    fetchBranches();
  }, [selectedLanguage]);

 const translations  = useSelector(
    (state: RootState) => state.translations.data
  );

  return (
    <section className={styles.addresses_section}>
      <div className="container">
        <div className={styles.row}>
          <p className={styles.address_text}>{translations.our_address}</p>

          {/* <div className={styles.search_box}>
            <input type="text" placeholder="Axtar..." />
            <img className={styles.searchIcon} src={searchIcon} alt="icon" />
          </div> */}
        </div>
        <div className={styles.addresses}>
          {adress?.map((element, i) => {
            return (
              <div key={i} className={styles.address_card}>
                <div className={styles.card_head}>
                  <div className={styles.icon_box}>
                    <img src={location} alt="icon" />
                  </div>
                  <div className={styles.branch}>
                    <p>{element.name}</p>
                    <p>{element.filial_category}</p>
                  </div>
                </div>
                <div className={styles.other_infos}>
                  <p>{element.address}</p>
                  <p>{element.work_days}</p>
                  <p>{element.number}</p>
                  <p>{element.email}</p>
                </div>
                <button className={styles.show_map}>
                  <Link to={element.filial_url}>
                    {translations.show_in_map}

                  </Link>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Adress;
