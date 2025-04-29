import React, { useEffect, useState } from "react";
import styles from "./searchDropDown.module.scss";
import Xicon from "../../assets/images/header/icons/X.svg";
import HeaderProductCategories from "../../layouts/Header/headerServices/HeaderServices";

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
  const [searchData, setSearchData] = useState<any[]>([]);

  const handleMouseEnter = (itemName: string) => {
    setHoveredItem(itemName);
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  const fetchData = async () => {
    try {
      const response = await HeaderProductCategories.getSearchProduct("protector");
      console.log("API Cavabı:", response); // API cavabını tam olaraq yoxlayın

      // response.data içərisindəki products-a daxil olun
      if (response.data && response.data.products && response.data.products.length > 0) {
        setSearchData(response.data.products);
        console.log("Məhsullar:", response.data.products); // Məhsulları konsola yazdırın
      } else {
        console.log("Məhsullar tapılmadı");
      }
    } catch (error) {
      console.error("Xəta baş verdi:", error); // Xətanı daha yaxşı tapmaq üçün
    }
  };

  const searchHandler = (searchValue: string) => {
    setSearchValue(searchValue);  // searchValue state-ni yenilə
    if (searchValue === '') {
      fetchData();  // Search boşa gedərsə yenidən məlumat yüklə
    } else {
      setSearchData(prevData => prevData.filter(item =>
        item.product_name.toLowerCase().includes(searchValue.toLowerCase())
      ));
    }
  };

  // Komponentin yüklənməsi ilə bir dəfə çağırılacaq
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div
      className={styles.dropdownContainer}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className={styles.dropDownContent}>
        <div className={styles.searchInputContent}>
          <input
            placeholder="Axtar"
            className={styles.searchInput}
            value={searchValue}
            onChange={(e) => searchHandler(e.target.value)}  // searchValue dəyişəndə searchHandler çağırılır
          />
          {searchValue && (
            <img
              className={styles.xicons}
              src={Xicon}
              alt="X icon"
              onClick={() => {
                setSearchValue('');
                fetchData();  // X ikona basıldığında məlumatları yenilə
              }}
              style={{ cursor: "pointer" }}
            />
          )}
        </div>
        <div className={styles.endSearch}>
          <div className={styles.endSearchTitleContend}>

          </div>
          <div className={styles.endSearchContendTexts}>
            {searchData.length > 0 ? (
              searchData.map((product, index) => (
                <div key={index} className={styles.endSearchContendText}>
                  <div className={styles.searchCover}>
                    <img src={product.cover_image} alt="" />
                    <div className={styles.searchTextContent}>
                      <div className={styles.searchTitle}>
                        {product.product_name}
                      </div>
                      <div className={styles.searchPrice}>
                        {product.price}AZN
                      </div>
                    </div>
                    <div className={styles.searchDescription} >
                     <p> {product.product_description}</p>
                    <p>  {product.product_slug}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className={styles.endSearchContendText}>Heç bir nəticə tapılmadı</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchDropDown;
