import React, { useState, useEffect } from "react";
import styles from "./HeaderDropDownMobile.module.scss";
import { Link, NavLink } from "react-router-dom";
import arrow from "../../../assets/images/header/icons/arrow.svg";
import back from "../../../assets/images/header/icons/back.svg";

interface HeaderDropdownProps {
  activeCategory: any[];
  onClick: () => void;
  path: string;
  isMobileDropdownOpen: boolean;
  setMobileNavbar: (value: boolean) => void;
  translations: any;
}

const HeaderDropDownMobile: React.FC<HeaderDropdownProps> = ({
  activeCategory,
  onClick,
  path,
  isMobileDropdownOpen,
  setMobileNavbar,
  translations,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState<any>(null);

  // Reset state when path changes
  useEffect(() => {
    setCurrentStep(1);
    setSelectedCategory(null);
    setSelectedSubCategory(null);
  }, [path]);

  // Initialize first category when dropdown opens
  useEffect(() => {
    if (
      isMobileDropdownOpen &&
      activeCategory.length > 0 &&
      path !== "others"
    ) {
      setSelectedCategory(activeCategory[0]);
    }
  }, [isMobileDropdownOpen, activeCategory, path]);

  const handleBackClick = () => {
    if (currentStep === 3) {
      setCurrentStep(2);
    } else if (currentStep === 2) {
      setCurrentStep(1);
    }
  };

  const renderProducts = () => (
    <>
      {currentStep === 1 && (
        <ul className={styles.category_items}>
          {activeCategory.map((category) => (
            <li
              key={category.id}
              className={styles.dropdown_category}
              onClick={() => {
                setSelectedCategory(category);
                setCurrentStep(2);
              }}
            >
              <Link to={`products/${category.id}`}>{category.name}</Link>
              <img src={arrow} alt="arrow" />
            </li>
          ))}
        </ul>
      )}

      {currentStep === 2 && selectedCategory && (
        <ul className={styles.category_items}>
          <li className={styles.backButton} onClick={handleBackClick}>
            <img src={back} alt="back" />
            <p>{selectedCategory.name}</p>
          </li>
          {selectedCategory.children?.map((subCategory: any) => (
            <li
              key={subCategory.id}
              className={styles.dropdown_category}
              onClick={() => {
                setSelectedSubCategory(subCategory);
                setCurrentStep(3);
              }}
            >
              <Link to={`products/${subCategory.id}`}>{subCategory.name}</Link>
              <img src={arrow} alt="arrow" />
            </li>
          ))}
        </ul>
      )}

      {currentStep === 3 && selectedSubCategory && (
        <ul className={styles.category_items}>
          <li className={styles.backButton} onClick={handleBackClick}>
            <img src={back} alt="back" />
            <p>{selectedSubCategory.name}</p>
          </li>
          {selectedSubCategory.children?.map((item: any) => (
            <li key={item.id}>
              <NavLink
                to={`/products/${item.id}`}
                className={styles.dropdown_category}
                onClick={() => setMobileNavbar(false)}
              >
                {item.name}
                <img src={arrow} alt="arrow" />
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </>
  );
  const renderServices = () => (
    <>
      {currentStep === 1 && (
        <ul className={styles.category_items}>
          {activeCategory.map((serviceGroup) => (
            <li
              key={serviceGroup.id}
              className={styles.dropdown_category}
              onClick={() => {
                setSelectedCategory(serviceGroup);
                setCurrentStep(2);
              }}
            >
              <div>{serviceGroup.name}</div>
              <img src={arrow} alt="arrow" />
            </li>
          ))}
        </ul>
      )}

      {currentStep === 2 && selectedCategory && (
        <ul className={styles.category_items}>
          <li className={styles.backButton} onClick={handleBackClick}>
            <img src={back} alt="back" />
            <p>{translations?.services}</p>
          </li>
          {selectedCategory.services?.map((service: any) => (
            <li key={service.id}>
              <NavLink
                to={`/itemRepair/${service.id}`}
                className={styles.dropdown_category}
                onClick={() => setMobileNavbar(false)}
              >
                {service.name}
                <img src={arrow} alt="arrow" />
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </>
  );

  const renderOtherPages = () => (
    <ul className={styles.category_items}>
      <li>
        <NavLink
          to="/campaigns"
          className={styles.dropdown_category}
          onClick={() => setMobileNavbar(false)}
        >
          {translations?.campaigns}
          <img src={arrow} alt="arrow" />
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/about"
          className={styles.dropdown_category}
          onClick={() => setMobileNavbar(false)}
        >
          {translations?.about_us}
          <img src={arrow} alt="arrow" />
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/contact"
          className={styles.dropdown_category}
          onClick={() => setMobileNavbar(false)}
        >
          {translations?.contact}
          <img src={arrow} alt="arrow" />
        </NavLink>
      </li>
    </ul>
  );

  return (
    <div className={styles.mobile_dropdown} onClick={onClick}>
      <div className={styles.dropdown_content}>
        {path === "products" && renderProducts()}
        {path === "services" && renderServices()}
        {path === "others" && renderOtherPages()}
      </div>
    </div>
  );
};

export default HeaderDropDownMobile;
