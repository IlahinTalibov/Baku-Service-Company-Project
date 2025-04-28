import React, { useEffect } from "react";
import styles from "./HeaderDropdownProducts.module.scss";
import { NavLink } from "react-router-dom";
import LogoIcon from "../../../assets/images/header/icons/LogoDropDownpng.png";

interface HeaderDropdownProps {
  activeCategory: ApiCategory[];
  hoveredCategory: string | null;
  activeItems: ApiSubCategory[] | null;
  setHoveredCategory: (name: string | null) => void;
  setActiveItems: (items: ApiSubCategory[] | null) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  path: string;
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

const HeaderDropdownProducts: React.FC<HeaderDropdownProps> = ({
  activeCategory,
  activeItems,
  setHoveredCategory,
  setActiveItems,
  onMouseEnter,
  onMouseLeave,
  path,
}) => {
  useEffect(() => {
    if (path === "products" && activeCategory.length > 0) {
      setHoveredCategory(activeCategory[0].name);
      setActiveItems(activeCategory[0]?.children || null);
    }
  }, [activeCategory, path, setActiveItems, setHoveredCategory]);

  return (
    <div
      className={styles.dropdownContainer}
      style={{ height: path === "services" ? "60vh" : "75vh" }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className={styles.dropDownContent}>
        {path === "services" ? (
          // Services content remains the same
          <div className={styles.servicesLeftContent}>
            <h2 className={styles.servicesLeftTitle}>Xidmətlər</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <img
                className={styles.servicesLeftImg}
                src={LogoIcon}
                alt={LogoIcon}
              />
              <p className={styles.servicesLeftText}>
                Bütün servis xidmətləri
                <br /> professional peşəkarlar tərəfindən qısa bir zamanda
                aparılır.
              </p>
            </div>
          </div>
        ) : (
          // Products content updated for API structure
          <>
            <ul className={styles.categoryItems}>
              {activeCategory.map((category, index) => (
                <li
                  key={category.id}
                  className={styles.dropdown_category}
                  onMouseEnter={() => {
                    setHoveredCategory(category.name);
                    setActiveItems(category.children || null);
                  }}
                >
                  <NavLink
                    to={`/products/${category.id}`}
                    className={styles.categoryName}
                  >
                    {category.name}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className={styles.dropDownLeft}>
              {activeItems?.map((subCategory) => (
                <ul key={subCategory.id} className={styles.itemList}>
                  <li className={styles.itemsTitle}>
                    <NavLink
                      to={`/products/${subCategory.parent_id}/${subCategory.id}`}
                      className={styles.link}
                    >
                      {subCategory.name}
                    </NavLink>
                  </li>
                  {subCategory.children?.map((item) => (
                    <li key={item.id} className={styles.categoryItem}>
                      <NavLink
                        to={`/products/${subCategory.parent_id}/${subCategory.id}/${item.id}`}
                        className={styles.link}
                      >
                        {item.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default HeaderDropdownProducts;
