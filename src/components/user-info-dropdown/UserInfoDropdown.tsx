import React, { useEffect, useState } from "react";
import styles from "./userInfoDropdown.module.scss";
import { NavLink } from "react-router-dom";
import LogoIcon from "../../assets/images/header/icons/LogoDropDownpng.png";
import BoxIcon from "../../assets/images/header/icons/box.svg";
import BagIcon from "../../assets/images/header/icons/bag-outline.svg";
import Accİon from "../../assets/images/header/icons/order.svg";
import AccİonLight from "../../assets/images/header/icons/order-light.svg";
import PersonIcon from "../../assets/images/header/icons/person.svg";
import BoxIconLight from "../../assets/images/header/icons/boxIconLight.svg";
import BagIconLight from "../../assets/images/header/icons/BagIconLight.svg";
import PersonIconLight from "../../assets/images/header/icons/PersonIconLight.svg";
import LogoutIcon from "../../assets/images/header/icons/logout.svg";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../redux/store";
import ProfileServices from "../pages/account-info/profileService/ProfileService";
interface HeaderDropdownProps {
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const UserInfoDropdown: React.FC<HeaderDropdownProps> = ({
  onMouseEnter,
  onMouseLeave,
}) => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const isUser = useSelector((state: RootState) => state.user.isUser);
  const dispatch = useDispatch();
  const handleMouseEnter = (itemName: string) => {
    setHoveredItem(itemName);
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };
  const [profileData, setProfileData] = useState<any>({});
  const [profileDataLoading, setProfileDataLoading] = useState<boolean>(true);
  const [formValues, setFormValues] = useState({
    name: "",
    surname: "",
    email: "",
    phoneIndex: "",
    phoneNumber: "",
    fin: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    address: "",
  });

  const fetchProfileData = async () => {
    try {
      const response = await ProfileServices.ProfileData();
      setProfileData(response.name);
      console.log("response", response);

      setFormValues((prevValues) => ({
        ...prevValues,
        name: response.name || prevValues.name,
        surname: response.surname || prevValues.surname,
        email: response.email || prevValues.email,
        phoneNumber: response.number || prevValues.phoneNumber,
        fin: response.fin || prevValues.fin,
        address: response.address || prevValues.address,
      }));
    } catch (error) {
      console.error("Məlumat alınmadı", error);
      setProfileData({});
    } finally {
      setProfileDataLoading(false);
    }
  };
  useEffect(() => {
    fetchProfileData();
  }, []);
  return (
    <div
      className={styles.dropdownContainer}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className={styles.dropDownContent}>
        <div className={styles.servicesLeftContent}>
          <h2 className={styles.servicesLeftTitle}>Hesabın idarəsi</h2>
          <div className={styles.iconText}>
            <img className={styles.servicesLeftImg} src={LogoIcon} alt="Logo" />
            <p className={styles.servicesLeftText}>
              Bütün servis xidmətləri
              <br />
              professional peşəkarlar tərəfindən qısa bir zamanda aparılır.
            </p>
          </div>
        </div>

        <div className={styles.dropDownLeft}>
          <ul className={styles.itemList}>
            <li className={styles.itemsTitle}>{formValues.name}</li>
            <li
              className={styles.item}
              onMouseEnter={() => handleMouseEnter("accountInfo")}
              onMouseLeave={handleMouseLeave}
            >
              <NavLink to={"/accountInfo"} className={styles.link}>
                <img
                  src={
                    hoveredItem === "accountInfo" ? PersonIconLight : PersonIcon
                  }
                  alt="Hesab"
                />
                Hesab məlumatlarım
              </NavLink>
            </li>
            <li
              className={styles.item}
              onMouseEnter={() => handleMouseEnter("orders")}
              onMouseLeave={handleMouseLeave}
            >
              <NavLink to={"/orders"} className={styles.link}>
                <img
                  src={hoveredItem === "orders" ? BoxIconLight : BoxIcon}
                  alt="Sifarişlərim"
                />{" "}
                Sifarişlərim
              </NavLink>
            </li>
            <li
              className={styles.item}
              onMouseEnter={() => handleMouseEnter("services")}
              onMouseLeave={handleMouseLeave}
            >
              <NavLink to={"/serviceOrders"} className={styles.link}>
                <img
                  src={hoveredItem === "services" ? BagIconLight : BagIcon}
                  alt="Xidmət sifarişlərim"
                />{" "}
                Xidmət sifarişlərim
              </NavLink>
            </li>
            <li
              className={styles.item}
              onMouseEnter={() => handleMouseEnter("accessory")}
              onMouseLeave={handleMouseLeave}
            >
              <NavLink to={"/accessoryOrders"} className={styles.link}>
                <img
                  src={hoveredItem === "accessory" ? AccİonLight : Accİon}
                  alt="Aksesuar sifarişlərim"
                />{" "}
                Aksesuar sifarişlərim
              </NavLink>
            </li>
            <li className={styles.item}>
              <NavLink
                to={"/exit"}
                className={styles.link}
                style={{ color: "red" }}
              >
                <img src={LogoutIcon} alt="Çıxış" /> Çıxış
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UserInfoDropdown;
