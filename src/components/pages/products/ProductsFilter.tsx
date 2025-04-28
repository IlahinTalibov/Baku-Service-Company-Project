import React, { useState } from "react";
import MinusIcon from "../../../assets/images/product-detail/Minus.svg";
import PlusIcon from "../../../assets/images/product-detail/Plus.svg";
import style from "./products.module.scss";
import FilterSection from "./FilterSection";

export default function ProductsFilter() {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [tags, setTags] = useState(["Göy", "Göy", "Göy", "Göy"]);

  const [openSections, setOpenSections] = useState({
    category: true,
    price: true,
    brand: true,
    color: true,
    condition: true,
    size: false,
  });

  const brands = ["Samsung", "LG", "Sony", "Panasonic"];
  const sizes = ["12 inch", "24 inch", "32 inch", "40 inch"];

  const handleSelect = (category: string, item: string) => {
    if (category === "brand") {
      if (selectedBrands.includes(item)) {
        setSelectedBrands([]);
      } else {
        setSelectedBrands([item]);
      }
    } else if (category === "size") {
      setSelectedSizes((prev) =>
        prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
      );
    }
  };

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div className={style.filter_container}>
      <div>
        <p className={style.title}> Alt kataqoriya</p>
        <div className={style.subtitle}>
          <p>Televizor</p>
          <p>Musiqi mərkəzi</p>
          <p>Ev kinoteatrları və saundbarlar</p>
          <p>Ev kinoteatrları və saundbarlar</p>
        </div>
      </div>

      <div>
        <div
          className={style.filter_header}
          onClick={() => toggleSection("price")}
        >
          <p className={style.title}>Qiymət</p>
          <button style={{ width: "28px", height: "28px" }}>
            <img
              style={{ objectFit: "contain", width: "100%", height: "100%" }}
              src={openSections.price ? MinusIcon : PlusIcon}
            />
          </button>
        </div>

        {openSections.price && (
          <div className={style.filter_price_content}>
            <input
              type="text"
              placeholder="20.00 azn"
              className={style.price_input}
            />
            <input
              type="text"
              placeholder="80.000 azn"
              className={style.price_input}
            />
          </div>
        )}
      </div>

      <FilterSection
        title="Brand"
        items={brands}
        selectedItems={selectedBrands}
        handleSelect={(item) => handleSelect("brand", item)}
        toggleSection={toggleSection}
        openSections={openSections}
        category="brand"
        isMultipleSelect={false}
      />

      <FilterSection
        title="Size"
        items={sizes}
        selectedItems={selectedSizes}
        handleSelect={(item) => handleSelect("size", item)}
        toggleSection={toggleSection}
        openSections={openSections}
        category="size"
      />
    </div>
  );
}
