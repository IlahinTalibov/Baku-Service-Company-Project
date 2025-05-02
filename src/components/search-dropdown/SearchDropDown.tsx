import React, { useEffect, useState } from "react";
import styles from "./searchDropDown.module.scss";
import Xicon from "../../assets/images/header/icons/X.svg";
import HeaderProductCategories from "../../layouts/Header/headerServices/HeaderServices";
import ReactLoading from "react-loading"; // Loading komponentini import edirik
import { Link } from "react-router-dom"; // Link import edilir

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
  const [loading, setLoading] = useState(false); // Loading state

  const handleMouseEnter = (itemName: string) => {
    setHoveredItem(itemName);
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  const fetchData = async (keyword: string) => {
    setLoading(true); // API çağırışı başladığında loading'i true edirik
    try {
      const response = await HeaderProductCategories.getSearchProduct(keyword); // keyword parametri ilə çağırılır
      console.log("API Cavabı:", response); // API cavabını tam olaraq yoxlayın

      if (
        response.data &&
        response.data.products &&
        response.data.products.length > 0
      ) {
        setSearchData(response.data.products);
        console.log("Məhsullar:", response.data.products); // Məhsulları konsola yazdırın
      } else {
        console.log("Məhsullar tapılmadı");
        setSearchData([]);
      }
    } catch (error) {
      console.error("Xəta baş verdi:", error); // Xətanı daha yaxşı tapmaq üçün
    } finally {
      setLoading(false); // API sorğusu bitdikdən sonra loading'i false edirik
    }
  };

  const searchHandler = (searchValue: string) => {
    setSearchValue(searchValue); // searchValue state-ni yenilə
    if (searchValue === "") {
      setSearchData([]); // searchValue boş olduqda, nəticələri sıfırla
    } else {
      fetchData(searchValue); // Search value dəyişdikcə yeni məlumatı API-dən gətir
    }
  };

  // Komponentin yüklənməsi ilə bir dəfə çağırılacaq
  useEffect(() => {
    setSearchData([]); // İlk açılışda heç bir nəticə göstərilmesin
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
            onChange={(e) => searchHandler(e.target.value)} // searchValue dəyişəndə searchHandler çağırılır
          />
          {searchValue && (
            <img
              className={styles.xicons}
              src={Xicon}
              alt="X icon"
              onClick={() => {
                setSearchValue("");
                setSearchData([]); // X ikona basıldığında nəticələri sıfırla
              }}
              style={{ cursor: "pointer" }}
            />
          )}
        </div>
        <div className={styles.endSearch}>
          <div className={styles.endSearchTitleContend}>
            {/* Burada axtarışın başlığı ola bilər */}
          </div>
          <div className={styles.endSearchContendTexts}>
            {loading ? ( // Loading vəziyyətini yoxlayırıq
              <div className={styles.loadingContainer}>
                <ReactLoading
                  type="spin"
                  color="#3983f0"
                  height={50}
                  width={50}
                />
                <p className={styles.loadingText}>Yüklənir...</p>{" "}
                {/* Loading mesajı */}
              </div>
            ) : searchValue && searchData.length === 0 ? ( // Nəticə yoxdursa bu mesajı göstərəcək
              <p className={styles.endSearchContendText}>
                Heç bir nəticə tapılmadı
              </p>
            ) : (
              searchData.length > 0 &&
              searchData.map((product, index) => (
                <Link
                  to={`/productDetail/${product.id}`} // <-- Link əlavə olundu
                  key={index}
                  className={styles.endSearchContendText}
                  style={{ textDecoration: "none", color: "inherit" }} // Stilini qorumaq üçün
                >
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
                    <div className={styles.searchDescription}>
                      <p>{product.product_description}</p>
                      <p>{product.product_slug}</p>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchDropDown;
