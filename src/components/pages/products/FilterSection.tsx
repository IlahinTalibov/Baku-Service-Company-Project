import React from "react";
import style from "./products.module.scss";
import MinusIcon from "../../../assets/images/product-detail/Minus.svg";
import PlusIcon from "../../../assets/images/product-detail/Plus.svg";
import SearchIcon from "../../../assets/images/pages/products/SearchIcon.svg";
import CheckedIcon from "../../../assets/images/product-filter/checked.svg";

export default function FilterSection({
  title,
  items,
  selectedItems,
  handleSelect,
  toggleSection,
  openSections,
  category,
  isMultipleSelect = true,
}: {
  title: string;
  items: string[];
  selectedItems: string[];
  handleSelect: (item: string) => void;
  toggleSection: (
    section: "category" | "color" | "price" | "brand" | "condition" | "size"
  ) => void;
  openSections: { [key: string]: boolean };
  category: "category" | "color" | "price" | "brand" | "condition" | "size";
  isMultipleSelect?: boolean;
}) {
  return (
    <div>
      <div
        className={style.filter_header}
        onClick={() => toggleSection(category)}
      >
        <p className={style.title}>{title}</p>
        <button style={{ width: "28px", height: "28px" }}>
          <img
            style={{ objectFit: "contain", width: "100%", height: "100%" }}
            src={openSections[category] ? MinusIcon : PlusIcon}
          />
        </button>
      </div>

      {openSections[category] && (
        <div className={style.filter_content}>
          <div className={style.search_input_container}>
            <img src={SearchIcon} />
            <input type="text" placeholder="Axtar" />
          </div>

          <div className={style.items_container}>
            {items.map((item) => (
              <button
                key={item}
                className={style.item}
                onClick={() => handleSelect(item)}
              >
                <div className={style.check_box}>
                  {!isMultipleSelect && (
                    <div
                      style={{
                        backgroundColor: selectedItems.includes(item)
                          ? "#191B32"
                          : "",
                      }}
                    />
                  )}

                  {selectedItems.includes(item) && isMultipleSelect && (
                    <img src={CheckedIcon} style={{ width: 24, height: 24 }} />
                  )}
                </div>
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
