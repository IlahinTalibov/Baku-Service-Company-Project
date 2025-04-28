import React, { useState, useEffect } from "react";
import styles from "./HeaderDropDownMobile.module.scss";
import { NavLink } from "react-router-dom";
import arrow from "../../../assets/images/header/icons/arrow.svg";
import back from "../../../assets/images/header/icons/back.svg";
// import Xicon from "../../../assets/images/header/icons/X.svg";
// import Searchicon from "../../../assets/images/header/icons/searchlight.svg";

interface HeaderDropdownProps {
  activeCategory: ApiCategory[];
  onClick: () => void;
  path: string;
  isMobileDropdownOpen: boolean;
  setMobileNavbar: (value: boolean) => void;
}


interface ApiCategory {
  id: number;
  name: string;
  parent_id: number | null;
  children?: ApiSubCategory[];
}

interface ApiSubCategory {
  id: number;
  name: string;
  parent_id: number;
  children?: ApiItem[];
}

interface ApiItem {
  id: number;
  name: string;
  parent_id: number;
}

const HeaderDropDownMobile: React.FC<HeaderDropdownProps> = ({
  activeCategory,
  onClick,
  path,
  isMobileDropdownOpen,
  setMobileNavbar,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedCategory, setSelectedCategory] = useState<ApiCategory | null>(
    null
  );
  const [selectedSubCategory, setSelectedSubCategory] =
    useState<ApiSubCategory | null>(null);

  useEffect(() => {
    if (isMobileDropdownOpen && activeCategory.length > 0) {
      const firstCategory = activeCategory[0];
      setSelectedCategory(firstCategory);
      setCurrentStep(1);
    }
  }, [isMobileDropdownOpen, activeCategory]);
  useEffect(() => {
    path === "products" ? setCurrentStep(1) : setCurrentStep(2);
  }, [path]);

  return (
    <div
      className={styles.mobile_dropdown}
      onClick={onClick}
    >
      {/* <div className={styles.searchInputContent}>
        <img className={styles.search_icon} src={Searchicon} alt="search" />
        <input placeholder="Axtar" className={styles.searchInput} />
        <img className={styles.xicons} src={Xicon} alt="X" />
      </div> */}
      <div className={styles.dropdown_content}>
        {currentStep === 1 && (
          <ul className={styles.category_items}>
            {activeCategory.map((category, index) => (
              <li
                key={index}
                className={styles.dropdown_category}
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentStep(2);
                }}
              >
                <div>{category.name}</div>
                <div>
                  <img src={arrow} alt="arrow" />
                </div>
              </li>
            ))}
          </ul>
        )}

        {currentStep === 2 && selectedCategory && (
          <ul className={styles.category_items}>
            {path === "products" ? (
              <li
                className={styles.backButton}
                onClick={() => setCurrentStep(1)} // Birinci mərhələyə qayıtmaq
              >
                <img src={back} alt="back" />{" "}
                <p>{selectedCategory.name}</p>
              </li>
            ) : (
              <li className={styles.services}>
                <p>Xidmətlər</p>
              </li>
            )}
            {selectedCategory.children?.map((subCategory, index) => (
              <li
                key={index}
                className={styles.dropdown_category}
                onClick={() => {
                  setSelectedSubCategory(subCategory);
                  setCurrentStep(3);
                }}
              >
                <div>{subCategory.name}</div>
                <div>
                  <img src={arrow} alt="arrow" />
                </div>
              </li>
            ))}
          </ul>
        )}

        {currentStep === 3 && selectedSubCategory && (
          <ul className={styles.category_items}>
            <li
              className={styles.backButton}
              onClick={() => setCurrentStep(2)} // İkinci mərhələyə qayıtmaq
            >
              <img src={back} alt="back" />
              <p>{selectedSubCategory.name}</p>
            </li>
            {selectedSubCategory?.children?.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={''}
                  className={styles.dropdown_category}
                  onClick={() => setMobileNavbar(false)}
                >
                  {item.name}
                  <div>
                    <img src={arrow} alt="arrow" />
                  </div>
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default HeaderDropDownMobile;
