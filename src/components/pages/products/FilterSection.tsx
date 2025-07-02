import React, { useState } from "react";
import style from "./products.module.scss";
import MinusIcon from "../../../assets/images/product-detail/Minus.svg";
import PlusIcon from "../../../assets/images/product-detail/Plus.svg";
import SearchIcon from "../../../assets/images/pages/products/SearchIcon.svg";
import CheckedIcon from "../../../assets/images/product-filter/checked.svg";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";

export default function FilterSection({
  title,
  items,
  selectedItems,
  handleSelect,
  toggleSection,
  openSections,
  category,
  isMultipleSelect = true,
  fieldName,
}: {
  title: string;
  items: { [key: string]: any }[];
  selectedItems: string[];
  handleSelect: (item: string) => void;
  toggleSection: (section: string) => void;
  openSections: { [key: string]: boolean };
  category: string;
  isMultipleSelect?: boolean;
  fieldName: string;
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredItems = items.filter((item) =>
    item[fieldName]?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const translations = useSelector(
    (state: RootState) => state.translations.data
  );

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
            alt=""
          />
        </button>
      </div>

      {openSections[category] && (
        <div className={style.filter_content}>
          <div className={style.search_input_container}>
            <img src={SearchIcon} alt=""/>
            <input
              type="text"
              placeholder={translations.search}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className={style.items_container}>
            {filteredItems.map((item: any, index: number) => (
              <button
                key={index}
                className={style.item}
                onClick={() => handleSelect(item)}
              >
                <div className={style.check_box}>
                  {!isMultipleSelect && (
                    <div
                      className={style.check_box_div}
                      style={{
                        backgroundColor: selectedItems.includes(item)
                          ? "#191B32"
                          : "",
                      }}
                    />
                  )}

                  {selectedItems.includes(item) && isMultipleSelect && (
                    <img
                      src={CheckedIcon}
                      style={{ width: 24, height: 24 }}
                      alt=""
                    />
                  )}
                </div>
                <p className={style.text}>{item[fieldName]}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
