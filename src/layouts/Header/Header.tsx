import React, { useEffect, useRef, useState } from "react";
import styles from "./Header.module.scss";
import call_icon from "../../assets/images/header/icons/call.svg";
import search_icon from "../../assets/images/header/icons/search.svg";
import heart_icon from "../../assets/images/header/icons/heart.svg";
import basket_icon from "../../assets/images/header/icons/basket.svg";
import menu_icon from "../../assets/images/header/icons/menu.svg";
import close_icon from "../../assets/images/header/icons/close.svg";
import logo from "../../assets/images/site-logo/logo.svg";
import mobile_logo from "../../assets/images/site-logo/mobile_logo.svg";
import PersonIcon from "../../assets/images/header/icons/ion_person.svg";
import { navigation } from "../../constants/navigations.constant";
import { Link, NavLink } from "react-router-dom";
import Button from "../../components/shared/Button/MainButton";
import UserInfoDropdown from "../../components/user-info-dropdown/UserInfoDropdown";
import SearchDropDown from "../../components/search-dropdown/SearchDropDown";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import BasketDrawer from "../../components/ui/basket-drawer/BasketDrawer";
import { useLocation } from "react-router-dom";
import { fetchUserData, setIsUser } from "../../redux/Slices/userSlice";
import HeaderDropdownProducts from "../../components/header/header-dropdown/HeaderDropdownProducts";
import HeaderDropDownMobile from "../../components/header/header-dropdown-mobile/HeaderDropDownMobile";
import HeaderProductCategories from "./headerServices/HeaderServices";
import { getTranslations } from "../../redux/Slices/dictionarySlice";
import { useAppDispatch } from "../../hooks/hook";
import { ApiCategory, ApiSubCategory, LanguageDataType } from "./types/types";
import { setLanguage } from "../../redux/Slices/languageSlice";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import ThemeToggle from "../../components/theme/Theme";

const Header: React.FC = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const [activeCategory, setActiveCategory] = useState<ApiCategory[] | null>(
    null
  );
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [activeItems, setActiveItems] = useState<ApiSubCategory[] | null>(null);
  const [isUserInfoDropdown, setIsUserInfoDropdown] = useState(false);
  const [isLangOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState<LanguageDataType[] | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [otherLinks, setOtherLinks] = useState(false);
  const [isSearchDropdown, setIsSearchDropdown] = useState(false);
  const [path, setPath] = useState<string>("");
  const [mobileNavbar, setMobileNavbar] = useState(false);
  const [isBasketOpen, setIsBasketOpen] = useState(false);
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [services, setServices] = useState([]);
  const userInfoDropdownRef = useRef<HTMLDivElement>(null);
  const searchDropdownRef = useRef<HTMLDivElement>(null);
  const languageModalRef = useRef<HTMLUListElement>(null);
  const navbarRef = useRef<HTMLDivElement>(null);
  const productsDropdownRef = useRef<HTMLDivElement>(null);
  const totalQuantity = useSelector(
    (state: RootState) => state.basket.totalQuantity
  );
  const favoritesCount = useSelector(
    (state: RootState) => state.favorites.favoritesCount
  );
  const user = useSelector((state: RootState) => state.user.userData);
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage
  );

  const handleLanguageSelect = (lang: LanguageDataType) => {
    setIsDropdownOpen(false);
    dispatch(setLanguage(lang));
  };

  const dispatch_ = useAppDispatch();
  const token = localStorage.getItem("BscToken");

  useEffect(() => {
    dispatch_(fetchUserData());
  }, [dispatch_, selectedLanguage]);

  useEffect(() => {
    if (selectedLanguage) {
      dispatch_(getTranslations());
    }
  }, [dispatch_, selectedLanguage]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await HeaderProductCategories.AllHeaderProductCategories();
        setCategories(data.data.data);
      } catch (error) {
        console.error("Məlumat alınmadı:", error);
      }
    };
    fetchData();
  }, [selectedLanguage]);

  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const response = await HeaderProductCategories.getLanguegs();
        const languages = response.data.data;
        setLang(languages);

        const storedLangCode = localStorage.getItem("bsc-lang");
        const foundLang = languages.find(
          (item: LanguageDataType) => item.code === storedLangCode
        );

        if (foundLang) {
          dispatch(setLanguage(foundLang));
        } else {
          dispatch(setLanguage(languages[0]));
        }
      } catch (error) {
        console.error("Dillər alınmadı:", error);
      }
    };
    fetchLanguages();
  }, [dispatch]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await HeaderProductCategories.AllHeaderServices();
        setServices(data.data.data);
      } catch (error) {}
    };
    fetchData();
  }, [selectedLanguage]);

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (
        userInfoDropdownRef.current &&
        !userInfoDropdownRef.current.contains(event.target)
      ) {
        setIsUserInfoDropdown(false);
      }
      if (
        searchDropdownRef.current &&
        !searchDropdownRef.current.contains(event.target)
      ) {
        // setIsSearchDropdown(false);
      }
      if (
        languageModalRef.current &&
        !languageModalRef.current.contains(event.target)
      ) {
        setLangOpen(false);
      }
      if (
        productsDropdownRef.current &&
        !productsDropdownRef.current.contains(event.target) &&
        !event.target.closest(`.${styles.nav_list}`)?.contains(event.target)
      ) {
        setActiveCategory(null);
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const getToken = () => {
      const token = localStorage.getItem("BscToken");
      if (token) {
        dispatch(setIsUser(true));
      } else {
        dispatch(setIsUser(false));
      }
    };
    getToken();
  }, [dispatch]);

  const toggleDropdown = () => {
    setLangOpen((prevState) => !prevState);
  };

  useEffect(() => {
    if (!mobileNavbar) {
      setPath("");
    }
  }, [mobileNavbar]);

  const handleDropdownClick = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    type: "products" | "services"
  ): void => {
    e.preventDefault();

    if (isDropdownOpen && path === type) {
      setActiveCategory(null);
      setIsDropdownOpen(false);
      return;
    }

    setPath(type);

    if (type === "products") {
      const transformedCategories: ApiCategory[] = categories.map(
        (category) => ({
          ...category,
          children: category.children?.map((subCategory) => ({
            ...subCategory,
            children: subCategory.children?.map((item) => ({
              id: item.id,
              name: item.name,
              parent_id: item.parent_id,
            })),
          })),
        })
      );
      setActiveCategory(transformedCategories);
    } else if (type === "services") {
      setActiveCategory(services);
    }

    setIsDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    setActiveCategory(null);
    setIsDropdownOpen(false);
    setIsUserInfoDropdown(false);
  };

  useEffect(() => {
    setIsDropdownOpen(false);
    setIsUserInfoDropdown(false);
  }, [location]);

  useEffect(() => {
    if (mobileNavbar) {
      const firstCategory = navigation.find((nav) => nav.dropdown);
      if (firstCategory) {
        setPath("products");
      }
    }
  }, [mobileNavbar]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 993) {
        setMobileNavbar(false);
        setOtherLinks(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const closeMobileNavbar = () => {
    setMobileNavbar(false);
    setTimeout(() => setOtherLinks(false), 300);
  };

  if (translations?.Loading) {
    return <Skeleton count={5} />;
  }

  return (
    <header id={styles.header}>
      <div className={styles.header_top}>
        <div className={styles.header_top_content}>
          <div className={styles.header_top_right}>
            <ThemeToggle />
            <div className={styles.end}>
     <a href="tel:*991" className={styles.header_end}>
  <img src={call_icon} alt="call" className={styles.call_icon} />
  <p className={styles.end_text}>*991</p>
</a>
            </div>
            <div className={styles.header_end}>
              <div
                className={styles.language_button}
                onClick={toggleDropdown}
              >
                {selectedLanguage?.code && (
                  <img
                    src={selectedLanguage.image}
                    alt="language"
                    className={styles.language_icon}
                  />
                )}
                <span className={styles.selected_text}>
                  {selectedLanguage?.code}
                </span>
              </div>
              {isLangOpen && (
                <ul className={styles.language_list} ref={languageModalRef}>
                  {lang?.map((item: any) => (
                    <li
                      key={item.id}
                      onClick={() => {
                        handleLanguageSelect(item);
                        setLangOpen(!isLangOpen);
                      }}
                      className={styles.language_item}
                    >
                      <img
                        src={item.image}
                        alt={item.code}
                        className={styles.language_flag}
                      />
                      <span className={styles.selected_text}>
                        {item.code}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.header_bottom}>
        <div className="container">
          <div className={styles.header_bottom_content}>
            <div className={styles.header_bottom_start}>
              <div
                className={styles.menu_icon}
                onClick={() => {
                  setMobileNavbar(!mobileNavbar);
                  setOtherLinks(true);
                }}
              >
                <img src={menu_icon} alt="menu" />
              </div>
              <a href="/" className={styles.logo}>
                <img src={logo} alt="logo" />
              </a>
              <a href="/" className={styles.mobile_logo}>
                <img src={mobile_logo} alt="logo" />
              </a>
            </div>
            <div className={styles.navlink_container}>
              <ul className={styles.navlink_lists}>
                <li className={styles.nav_list}>
                  <NavLink
                    className={({ isActive }) =>
                      `${styles.link} ${
                        isActive || location.pathname.startsWith("/itemRepair")
                          ? styles.active
                          : ""
                      }`
                    }
                    to="/services"
                    onClick={(e) => handleDropdownClick(e, "services")}
                  >
                    {translations?.services}
                  </NavLink>
                </li>
                <li className={styles.nav_list}>
                  <NavLink
                    className={({ isActive }) =>
                      `${styles.link} ${
                        isActive || location.pathname.startsWith("/products")
                          ? styles.active
                          : ""
                      }`
                    }
                    to="/products"
                    onClick={(e) => handleDropdownClick(e, "products")}
                  >
                    {translations?.products}
                  </NavLink>
                </li>
                <li className={styles.nav_list}>
                  <NavLink
                    className={({ isActive }) =>
                      `${styles.link} ${isActive ? styles.active : ""}`
                    }
                    to="/campaigns"
                  >
                    {translations?.campaigns}
                  </NavLink>
                </li>
                <li className={styles.nav_list}>
                  <NavLink
                    className={({ isActive }) =>
                      `${styles.link} ${isActive ? styles.active : ""}`
                    }
                    to="/about"
                  >
                    {translations?.about_us}
                  </NavLink>
                </li>
                <li className={styles.nav_list}>
                  <NavLink
                    className={({ isActive }) =>
                      `${styles.link} ${isActive ? styles.active : ""}`
                    }
                    to="/contact"
                  >
                    {translations?.contact}
                  </NavLink>
                </li>
              </ul>
            </div>
            
            {/* NAVBAR - MOBİL VƏ DESKTOP */}
            <div
              ref={navbarRef}
              className={`${styles.navbar} ${mobileNavbar ? styles.open : ""}`}
            >
              {mobileNavbar && (
                <div className={styles.mobile_header}>
                  <div className={styles.x_icon} onClick={closeMobileNavbar}>
                    <img src={close_icon} alt="close" />
                  </div>
                </div>
              )}

              {/* MOBİL NAVLINKLƏR */}
              {mobileNavbar && (
                <div className={styles.mobile_navlinks}>
                  <ul className={styles.mobile_nav_list}>
                    <li>
                      <NavLink
                        to="/services"
                        onClick={(e) => {
                          handleDropdownClick(e, "services");
                        }}
                        className={({ isActive }) =>
                          `${styles.mobile_link} ${
                            isActive ? styles.active : ""
                          }`
                        }
                      >
                        {translations?.services}
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/products"
                        onClick={(e) => {
                          handleDropdownClick(e, "products");
                        }}
                        className={({ isActive }) =>
                          `${styles.mobile_link} ${
                            isActive ? styles.active : ""
                          }`
                        }
                      >
                        {translations?.products}
                      </NavLink>
                    </li>
                    {otherLinks && (
                      <>
                        <li>
                          <NavLink
                            to="/campaigns"
                            onClick={closeMobileNavbar}
                            className={({ isActive }) =>
                              `${styles.mobile_link} ${
                                isActive ? styles.active : ""
                              }`
                            }
                          >
                            {translations?.campaigns}
                          </NavLink>
                        </li>
                        <li>
                          <NavLink
                            to="/about"
                            onClick={closeMobileNavbar}
                            className={({ isActive }) =>
                              `${styles.mobile_link} ${
                                isActive ? styles.active : ""
                              }`
                            }
                          >
                            {translations?.about_us}
                          </NavLink>
                        </li>
                        <li>
                          <NavLink
                            to="/contact"
                            onClick={closeMobileNavbar}
                            className={({ isActive }) =>
                              `${styles.mobile_link} ${
                                isActive ? styles.active : ""
                              }`
                            }
                          >
                            {translations?.contact}
                          </NavLink>
                        </li>
                      </>
                    )}
                    {!otherLinks && (
                      <li>
                        <button
                          onClick={() => setOtherLinks(true)}
                          className={styles.mobile_link}
                        >
                          {translations?.others}
                        </button>
                      </li>
                    )}
                  </ul>
                </div>
              )}

              {/* SEARCH BOX - YALNIZ DESKTOP */}
              {!mobileNavbar && (
                <div className={styles.header_search_wrapper}>
                  <div
                    className={styles.search_box}
                    onClick={() => setIsSearchDropdown(!isSearchDropdown)}
                  >
                    <input
                      type="text"
                      placeholder={
                        translations?.search_placeholder || "Məhsul axtar..."
                      }
                      className={styles.search_input}
                    />
                    <button className={styles.search_button}>
                      <img src={search_icon} alt="search" />
                    </button>
                  </div>
                </div>
              )}

              {/* MOBİL DROPDOWN */}
              {mobileNavbar && (
                <HeaderDropDownMobile
                  path={path}
                  onClick={() => setHoveredCategory(hoveredCategory)}
                  activeCategory={path === "services" ? services : categories}
                  isMobileDropdownOpen={mobileNavbar}
                  setMobileNavbar={setMobileNavbar}
                  translations={translations}
                />
              )}
            </div>

            <div className={styles.header_bottom_end}>
              <div className={styles.functional_icons}>
                <div className={styles.icon_box}>
                  <div className={styles.count_wrapper}>
                    <p className={styles.icon_text}>{token ? favoritesCount : 0}</p>
                  </div>
                  <Link to="/favourites">
                    <img src={heart_icon} alt="heart" />
                  </Link>
                </div>
                
                <div
                  className={styles.icon_box}
                  onClick={() => setIsBasketOpen(true)}
                >
                  <div className={styles.count_wrapper}>
                    <p className={styles.icon_text}>{token ? totalQuantity : 0}</p>
                  </div>
                  <a
                    href="/"
                    className={styles.homeProductCard}
                    onClick={(e) => e.preventDefault()}
                  >
                    <img src={basket_icon} alt="basket" />
                  </a>
                </div>

                {/* AXTARIŞ İKONU - YALNIZ MOBİL VƏ TABLET */}
                <div 
                  className={`${styles.icon_box} ${styles.mobile_search_icon}`}
                  onClick={() => setIsSearchDropdown(!isSearchDropdown)}
                >
                  <img src={search_icon} alt="search" />
                </div>
              </div>

              {token ? (
                <div className={styles.functional_icons}>
                  <div
                    className={styles.icon_box}
                    onClick={(e) => e.preventDefault()}
                  >
                    <a href="/">
                      <img
                        onClick={() => setIsUserInfoDropdown(!isUserInfoDropdown)}
                        src={PersonIcon}
                        alt="User profile"
                      />
                    </a>
                  </div>
                </div>
              ) : (
                <div className={styles.header_login_btn}>
                  <Link to="/login">
                    <Button
                      text={translations?.login}
                      className={styles.login_btn}
                    />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP DROPDOWNS */}
      {isDropdownOpen && activeCategory && !mobileNavbar && (
        <div ref={productsDropdownRef}>
          <HeaderDropdownProducts
            path={path}
            onMouseEnter={() => setHoveredCategory(hoveredCategory)}
            onMouseLeave={handleMouseLeave}
            activeCategory={activeCategory}
            hoveredCategory={hoveredCategory}
            activeItems={activeItems}
            setHoveredCategory={setHoveredCategory}
            setActiveItems={setActiveItems}
            translations={translations}
          />
        </div>
      )}
      {isUserInfoDropdown && (
        <div ref={userInfoDropdownRef}>
          <UserInfoDropdown
            onMouseEnter={() => setHoveredCategory(hoveredCategory)}
            onMouseLeave={handleMouseLeave}
            user={user}
            translations={translations}
          />
        </div>
      )}
      {isSearchDropdown && (
        <div ref={searchDropdownRef}>
          <SearchDropDown
            onMouseEnter={() => setHoveredCategory(hoveredCategory)}
            onMouseLeave={handleMouseLeave}
            translations={translations}
          />
        </div>
      )}
      {isBasketOpen && (
        <BasketDrawer isOpen={isBasketOpen} setIsOpen={setIsBasketOpen} />
      )}
    </header>
  );
};

export default Header;