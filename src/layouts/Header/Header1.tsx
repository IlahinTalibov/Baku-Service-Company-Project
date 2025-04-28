// import React, { useEffect, useRef, useState } from "react";
// import styles from "./Header.module.scss";
// import call_icon from "../../assets/images/header/icons/call.svg";
// import search_icon from "../../assets/images/header/icons/search.svg";
// import heart_icon from "../../assets/images/header/icons/heart.svg";
// import basket_icon from "../../assets/images/header/icons/basket.svg";
// import menu_icon from "../../assets/images/header/icons/menu.svg";
// import close_icon from "../../assets/images/header/icons/close.svg";
// import logo from "../../assets/images/site-logo/logo.svg";
// import mobile_logo from "../../assets/images/site-logo/mobile_logo.svg";
// import FlagTr from "../../assets/images/header/icons/flag_tr.png";
// import FlagAz from "../../assets/images/header/icons/flag_az.svg";
// import PersonIcon from "../../assets/images/header/icons/ion_person.svg";
// import { navigation } from "../../constants/navigations.constant";
// import { Link, NavLink } from "react-router-dom";
// import Button from "../../components/shared/Button/MainButton";
// import UserInfoDropdown from "../../components/user-info-dropdown/UserInfoDropdown";
// import SearchDropDown from "../../components/search-dropdown/SearchDropDown";
// import { useDispatch, useSelector } from "react-redux";
// import { RootState } from "../../redux/store";
// import BasketDrawer from "../../components/ui/basket-drawer/BasketDrawer";
// import { useLocation } from "react-router-dom";
// import { setIsUser } from "../../redux/Slices/userSlice";
// import HeaderDropdownProducts from "../../components/header/header-dropdown/HeaderDropdownProducts";
// import HeaderDropDownMobile from "../../components/header/header-dropdown-mobile/HeaderDropDownMobile";
// import { Flex } from "antd";
// import { fetchFavorites, selectFavorites } from "../../redux/Slices/FavoriteSlice";
// import HeaderProductCategories from "./headerServices/HeaderServices";
// const lang = [
//   {
//     id: 1,
//     lang: "AZ",
//     img: FlagAz,
//   },
//   {
//     id: 2,
//     lang: "TR",
//     img: FlagTr,
//   },
// ];

// interface Category {
//   categoryName: string;
//   categoryItems?: SubCategory[];
// }

// interface SubCategory {
//   id: number;
//   itemsTitle: string;
//   items: Item[];
// }

// interface Item {
//   path: string;
//   name: string;
// }

// const Header: React.FC = () => {
//   const location = useLocation();
//   const dispatch = useDispatch();

//   const [activeCategory, setActiveCategory] = useState<Category[] | null>(null);
//   const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
//   const [activeItems, setActiveItems] = useState<SubCategory[] | null>(null);
//   const [isUserInfoDropdown, setIsUserInfoDropdown] = useState(false);
//   const [isLangOpen, setLangOpen] = useState(false);
//   const [selectedLanguage, setSelectedLanguage] = useState({
//     id: 1,
//     lang: "Az",
//     img: FlagAz,
//   });
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [isSearchDropdown, setIsSearchDropdown] = useState(false);
//   const [path, setPath] = useState<string>("");
//   const isUser = useSelector((state: RootState) => state.user.isUser);
//   const [mobileNavbar, setMobileNavbar] = useState(false);
//   const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
//   const [isBasketOpen, setIsBasketOpen] = useState(false);
//   const [navlinks, setNavlinks] = useState<boolean>(false);
//   const [showMore, setShowMore] = useState(false);
//   const [categories, setCategories] = useState<any[]>([]);  // `any[]` tipi, çünki gələn data-nın strukturu məlum deyil

//   const navbarRef = useRef<HTMLDivElement>(null);
//   const otherLinksRef = useRef<HTMLUListElement>(null);
//   const totalQuantity = useSelector(
//     (state: RootState) => state.basket.totalQuantity
//   );
//   const favorites = useSelector((state: RootState) => state.favorites.favorites);
//   const handleLanguageSelect = (lang: {
//     id: number;
//     lang: string;
//     img: string;
//   }) => {
//     setSelectedLanguage(lang);
//     setIsDropdownOpen(false);
//   };


//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const data = await HeaderProductCategories.AllHeaderProductCategories();
//         console.log("HeaderProductCategories data:", data.data.data);
//         setCategories(data.data.data);

//       } catch (error) {
//         console.error("Məlumat alınmadı:", error);
//       }
//     };

//     fetchData();
//   }, []);



//   useEffect(() => {
//     const getToken = () => {
//       const token = localStorage.getItem("BscToken");
//       if (token) {
//         dispatch(setIsUser(true));
//       } else {
//         dispatch(setIsUser(false));
//       }
//     };
//     getToken();
//   }, []);

//   const toggleDropdown = () => {
//     setLangOpen((prevState) => !prevState);
//   };
//   const handleDropdownClick = (dropdown: Category[] | null) => {
//     if (isDropdownOpen && activeCategory === dropdown) {
//       setActiveCategory(null);
//       setIsDropdownOpen(false);
//     } else {
//       setActiveCategory(dropdown);
//       setIsDropdownOpen(true);
//     }
//   };
//   const handleMobileDropdownClick = (dropdown: Category[] | null) => {
//     setActiveCategory(dropdown);
//     setIsMobileDropdownOpen(true);
//   };

//   const handleMouseLeave = () => {
//     setActiveCategory(null);
//     setIsDropdownOpen(false);
//     setIsUserInfoDropdown(false);
//     setIsSearchDropdown(false);
//   };

//   useEffect(() => {
//     setIsDropdownOpen(false);
//     setIsUserInfoDropdown(false);
//     setIsSearchDropdown(false);
//   }, [location]);

//   useEffect(() => {
//     if (mobileNavbar) {
//       const firstCategory = navigation.find((nav) => nav.dropdown);
//       if (firstCategory) {
//         setActiveCategory(firstCategory.dropdown!);
//         setPath("products");
//       }
//       setIsMobileDropdownOpen(true);
//     }
//   }, [mobileNavbar]);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth > 993) {
//         setIsMobileDropdownOpen(false);
//         setMobileNavbar(false);
//       }
//     };
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   useEffect(() => {
//     const mediaQuery = window.matchMedia("(max-width: 1279px)");
//     setNavlinks(mediaQuery.matches);
//     const handleChange = (e: MediaQueryListEvent) => setNavlinks(e.matches);
//     mediaQuery.addEventListener("change", handleChange);
//     return () => mediaQuery.removeEventListener("change", handleChange);
//   }, []);

//   useEffect(() => {
//     const handleClickOutside = (event: any) => {
//       if (navbarRef.current && !navbarRef.current.contains(event.target)) {
//         setMobileNavbar(false);
//       }
//       if (
//         otherLinksRef.current &&
//         !otherLinksRef.current.contains(event.target)
//       ) {
//         setShowMore(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   return (
//     <header id={styles.header}>
//       <div className={styles.header_top}>
//         <div className="container">
//           <div className={styles.header_top_content}>
//             <div className={styles.header_end}>
//               <img src={call_icon} alt="call" />
//               <p className={styles.end_text}>*991</p>
//             </div>
//             {/* <div className={styles.header_top_content}>
//               <div className={styles.header_end}>
//                 <div
//                   className={styles.language_button}
//                   onClick={toggleDropdown}
//                 >
//                   <img
//                     src={selectedLanguage.img}
//                     alt="language"
//                     className={styles.language_icon}
//                   />
//                   <span className={styles.selected_text}>
//                     {selectedLanguage.lang}
//                   </span>
//                 </div>
//                 {isLangOpen && (
//                   <ul className={styles.language_list}>
//                     {lang.map((item) => (
//                       <li
//                         key={item.id}
//                         onClick={() => {
//                           handleLanguageSelect(item);
//                           setLangOpen(!isLangOpen);
//                         }}
//                         className={styles.language_item}
//                       >
//                         <img
//                           src={item.img}
//                           alt={item.lang}
//                           className={styles.language_flag}
//                         />
//                         {item.lang}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>
//             </div> */}
//           </div>
//         </div>
//       </div>
//       <div className={styles.header_bottom}>
//         <div className="container">
//           <div className={styles.header_bottom_content}>
//             <div className={styles.header_bottom_start}>
//               <div
//                 className={styles.menu_icon}
//                 onClick={() => setMobileNavbar(!mobileNavbar)}
//               >
//                 <img src={menu_icon} alt="menu" />
//               </div>
//               <a href={"/"} className={styles.logo}>
//                 <img src={logo} alt="logo" />
//               </a>
//               <a href={"/"} className={styles.mobile_logo}>
//                 <img src={mobile_logo} alt="logo" />
//               </a>
//             </div>
//             <div
//               ref={navbarRef}
//               className={`${mobileNavbar
//                 ? `${styles.navbar} ${styles.open} `
//                 : styles.navbar
//                 }`}
//             >
//               <ul className={styles.navlink_lists}>
//                 {mobileNavbar ? (
//                   <div className={styles.test}>
//                     {navigation.slice(0, 2).map((nav, i) => (
//                       <li
//                         key={i}
//                         className={styles.nav_list}
//                         onClick={() => {
//                           if (
//                             nav.path === "products" ||
//                             nav.path === "services"
//                           ) {
//                             handleMobileDropdownClick(nav.dropdown || null);
//                             setPath(nav.path);
//                           } else {
//                             setMobileNavbar(false);
//                           }
//                         }}
//                       >
//                         <NavLink
//                           className={({ isActive }) =>
//                             `${styles.link} ${isActive ? styles.active : ""}`
//                           }
//                           to={nav.path}
//                           onClick={(e) => {
//                             if (
//                               nav.path === "services" ||
//                               nav.path === "products"
//                             ) {
//                               e.preventDefault();
//                             }
//                           }}
//                         >
//                           {nav.name}
//                         </NavLink>
//                       </li>
//                     ))}
//                     <li className={styles.nav_list}>
//                       <span className={styles.link}>Digər</span>
//                     </li>
//                   </div>
//                 ) : navlinks ? (
//                   <>
//                     {navigation.slice(0, 3).map((nav, i) => (
//                       <li
//                         key={i}
//                         className={styles.nav_list}
//                         onClick={() => {
//                           if (
//                             nav.path === "products" ||
//                             nav.path === "services"
//                           ) {
//                             handleDropdownClick(nav.dropdown || null);
//                             setPath(nav.path);
//                           } else {
//                             setActiveCategory(null);
//                           }
//                         }}
//                       >
//                         <NavLink
//                           className={({ isActive }) =>
//                             `${styles.link} ${isActive ? styles.active : ""}`
//                           }
//                           to={nav.path}
//                           onClick={(e) => {
//                             if (
//                               nav.path === "services" ||
//                               nav.path === "products"
//                             ) {
//                               e.preventDefault();
//                             }
//                           }}
//                         >
//                           {nav.name}
//                         </NavLink>
//                       </li>
//                     ))}
//                     <li
//                       className={styles.nav_list}
//                       onClick={() => setShowMore(true)}
//                     >
//                       <span className={styles.link}>Digər</span>
//                     </li>
//                     {showMore && (
//                       <ul
//                         ref={otherLinksRef}
//                         className={styles.dropdown_navlinks}
//                       >
//                         {navigation.slice(3).map((nav, i) => (
//                           <li key={i} className={styles.nav_list}>
//                             <NavLink
//                               onClick={() => setShowMore(false)}
//                               className={({ isActive }) =>
//                                 `${styles.link} ${isActive ? styles.active : ""
//                                 }`
//                               }
//                               to={nav.path}
//                             >
//                               {nav.name}
//                             </NavLink>
//                           </li>
//                         ))}
//                       </ul>
//                     )}
//                   </>
//                 ) : (
//                   navigation.map((nav, i) => (
//                     <li
//                       key={i}
//                       className={styles.nav_list}
//                       onClick={() => {
//                         if (
//                           nav.path === "products" ||
//                           nav.path === "services"
//                         ) {
//                           handleDropdownClick(nav.dropdown || null);
//                           setPath(nav.path);
//                         } else {
//                           setActiveCategory(null);
//                         }
//                       }}
//                     >
//                       <NavLink
//                         className={({ isActive }) =>
//                           `${styles.link} ${isActive ? styles.active : ""}`
//                         }
//                         to={nav.path}
//                         onClick={(e) => {
//                           if (
//                             nav.path === "services" ||
//                             nav.path === "products"
//                           ) {
//                             e.preventDefault();
//                           }
//                         }}
//                       >
//                         {nav.name}
//                       </NavLink>
//                     </li>
//                   ))
//                 )}
//                 <div
//                   className={styles.x_icon}
//                   onClick={() => setMobileNavbar(false)}
//                 >
//                   <img src={close_icon} alt="menu" />
//                 </div>
//               </ul>
//               {mobileNavbar && (
//                 <HeaderDropDownMobile
//                   path={path}
//                   onClick={() => setHoveredCategory(hoveredCategory)}
//                   activeCategory={activeCategory || []}
//                   isMobileDropdownOpen={isMobileDropdownOpen}
//                   setMobileNavbar={setMobileNavbar}
//                 />
//               )}
//             </div>
//             {isDropdownOpen && activeCategory && !mobileNavbar && (
//               <HeaderDropdownProducts
//                 path={path}
//                 onMouseEnter={() => setHoveredCategory(hoveredCategory)}
//                 onMouseLeave={handleMouseLeave}
//                 activeCategory={activeCategory}
//                 hoveredCategory={hoveredCategory}
//                 activeItems={activeItems}
//                 setHoveredCategory={setHoveredCategory}
//                 setActiveItems={setActiveItems}
//               />
//             )}
//             {isUserInfoDropdown && (
//               <UserInfoDropdown
//                 onMouseEnter={() => setHoveredCategory(hoveredCategory)}
//                 onMouseLeave={handleMouseLeave}
//               />
//             )}
//             {isSearchDropdown && (
//               <SearchDropDown
//                 onMouseEnter={() => setHoveredCategory(hoveredCategory)}
//                 onMouseLeave={handleMouseLeave}
//               />
//             )}
//             <div className={styles.header_bottom_end}>
//               <div className={styles.functional_icons}>
//                 <div
//                   onClick={() => setIsSearchDropdown(!isSearchDropdown)}
//                   className={styles.icon_box}
//                 >
//                   <img src={search_icon} alt="search" />
//                 </div>
//                 <div className={styles.icon_box}>
//                   <div
//                     style={{
//                       position: "absolute",
//                       top: 0,
//                       left: -4,
//                       width: 20,
//                       height: 20,
//                       borderRadius: 999,
//                       background: "red",
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                     }}
//                   >
//                     <p
//                       style={{
//                         color: "#fff",
//                         fontSize: 12,
//                       }}
//                     >
//                       {favorites.length}
//                     </p>
//                   </div>
//                   <Link to={"/favourites"}>
//                     <img src={heart_icon} alt="heart" />
//                   </Link>
//                 </div>
//                 <div
//                   className={styles.icon_box}
//                   onClick={() => setIsBasketOpen(true)}
//                 >
//                   <div
//                     style={{
//                       position: "absolute",
//                       top: 0,
//                       left: -4,
//                       width: 20,
//                       height: 20,
//                       borderRadius: 999,
//                       background: "red",
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                     }}
//                   >
//                     <p
//                       style={{
//                         color: "#fff",
//                         fontSize: 12,
//                       }}
//                     >
//                       {totalQuantity}
//                     </p>
//                   </div>

//                   <a
//                     href="/"
//                     className={styles.homeProductCard}
//                     onClick={(e) => e.preventDefault()}
//                   >
//                     <img src={basket_icon} alt="basket" />
//                   </a>
//                 </div>
//               </div>
//               {isUser ? (
//                 <div className={styles.functional_icons}>
//                   <div
//                     className={styles.icon_box}
//                     onClick={(e) => e.preventDefault()}
//                   >
//                     <a href="/">
//                       <img
//                         onClick={() =>
//                           setIsUserInfoDropdown(!isUserInfoDropdown)
//                         }
//                         src={PersonIcon}
//                         alt="User profile"
//                       />
//                     </a>
//                   </div>
//                 </div>
//               ) : (
//                 <div className={styles.header_login_btn}>
//                   <Link to={"/login"}>
//                     <Button
//                       text="Daxil ol"
//                       className={styles.login_btn}
//                     ></Button>
//                   </Link>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {isBasketOpen && (
//         <BasketDrawer isOpen={isBasketOpen} setIsOpen={setIsBasketOpen} />
//       )}
//     </header>
//   );
// };

// export default Header;
import React from 'react'

const Header1 = () => {
  return (
    <div>Header1</div>
  )
}

export default Header1