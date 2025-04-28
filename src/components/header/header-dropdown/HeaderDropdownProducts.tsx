import React, { useEffect } from "react";
import styles from "./HeaderDropdownProducts.module.scss";
import { NavLink } from "react-router-dom";
import LogoIcon from "../../../assets/images/header/icons/LogoDropDownpng.png";

interface HeaderDropdownProps {
  activeCategory: Category[];
  hoveredCategory: string | null;
  activeItems: SubCategory[] | null;
  setHoveredCategory: (categoryName: string | null) => void;
  setActiveItems: (items: SubCategory[] | null) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  path: string;
}

interface Category {
  categoryName: string;
  categoryItems?: SubCategory[];
}

interface SubCategory {
  id: number;
  itemsTitle: string;
  items: Item[];
}

interface Item {
  path: string;
  name: string;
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
    if (path === "products") {
      setHoveredCategory(activeCategory[0].categoryName);
      setActiveItems(activeCategory[0]?.categoryItems || null);
    }
  }, []);
  return (
    <div
      className={styles.dropdownContainer}
      style={{ height: path === "services" ? "60vh" : "75vh" }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className={styles.dropDownContent}>
        {path === "services" ? (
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
          <ul className={styles.categoryItems}>
            {activeCategory.map((category, index) => (
              <li
                key={index}
                className={styles.dropdown_category}
                onMouseEnter={() => {
                  setHoveredCategory(category.categoryName);
                  setActiveItems(category.categoryItems || null);
                }}
              >
                <NavLink to={"/products"} className={styles.categoryName}>
                  {category.categoryName}
                </NavLink>
              </li>
            ))}
          </ul>
        )}
        <div className={styles.dropDownLeft}>
          <div className={styles.dropDownLeft}>
            {path === "products"
              ? activeItems?.map((categoryItems) => (
                  <ul key={categoryItems.id} className={styles.itemList}>
                    <li className={styles.itemsTitle}>
                      {categoryItems.itemsTitle}
                    </li>
                    {categoryItems.items.map((item, idx) => (
                      <li key={idx} className={styles.categoryItem}>
                        <NavLink to={item.path} className={styles.link}>
                          {item.name}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                ))
              : activeCategory[0].categoryItems?.map((categoryItems) => (
                  <ul key={categoryItems.id} className={styles.itemList}>
                    <li className={styles.itemsTitle}>
                      {categoryItems.itemsTitle}
                    </li>
                    {categoryItems.items.map((item, idx) => (
                      <li key={idx} className={styles.item}>
                        <NavLink to={item.path} className={styles.link}>
                          {item.name}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderDropdownProducts;
