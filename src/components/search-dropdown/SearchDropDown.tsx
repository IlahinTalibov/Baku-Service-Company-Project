import React, { useState } from "react";
import styles from "./searchDropDown.module.scss";
import Xicon from "../../assets/images/header/icons/X.svg";
interface HeaderDropdownProps {
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const SearchDropDown: React.FC<HeaderDropdownProps> = ({
  onMouseEnter,
  onMouseLeave,
}) => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [searchValue, setSearchValue] = useState("");

  const handleMouseEnter = (itemName: string) => {
    setHoveredItem(itemName);
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  return (
    <div
      className={styles.dropdownContainer}
      style={{ height: "60vh" }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className={styles.dropDownContent}>
        <div className={styles.searchInputContent}>
          <input
            placeholder="Axtar"
            className={styles.searchInput}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          {searchValue && (
            <img
              className={styles.xicons}
              src={Xicon}
              alt="X icon"
              onClick={() => setSearchValue("")}
              style={{ cursor: "pointer" }}
            />
          )}
        </div>
        <div className={styles.endSearch}>
          <div className={styles.endSearchTitleContend}>
            <h3 className={styles.endSearchTitle}>Son axtarılanlar</h3>
            <p className={styles.searchEndAllDelete}>Hamısını sil</p>
          </div>
          <div className={styles.endSearchContendTexts}>
            <p className={styles.endSearchContendText}>
              Qabyuyanlar üçün təmizləyici maye
            </p>
            <p className={styles.endSearchContendText}>Qısa</p>
            <p className={styles.endSearchContendText}>
              Qabyuyanlar üçün təmizləyici maye
            </p>
            <p className={styles.endSearchContendText}>Qısa</p>
            <p className={styles.endSearchContendText}>
              Qabyuyanlar üçün təmizləyici maye
            </p>
            <p className={styles.endSearchContendText}>Qısa</p>
            <p className={styles.endSearchContendText}>
              Qabyuyanlar üçün təmizləyici maye
            </p>
            <p className={styles.endSearchContendText}>Qısa</p>
            <p className={styles.endSearchContendText}>
              Qabyuyanlar üçün təmizləyici maye
            </p>
            <p className={styles.endSearchContendText}>Qısa</p>
            <p className={styles.endSearchContendText}>
              Qabyuyanlar üçün təmizləyici maye
            </p>
            <p className={styles.endSearchContendText}>Qısa</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchDropDown;
