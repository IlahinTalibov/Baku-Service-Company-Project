import React, { useState } from "react";
import MinusIcon from "../../../assets/images/product-detail/Minus.svg";
import PlusIcon from "../../../assets/images/product-detail/Plus.svg";
import style from "./products.module.scss";
import FilterSection from "./FilterSection";

interface FilterSectionProps {
  colors: any;
  brands: any;
  subcategories: any;
  specs: any;
}

export default function ProductsFilter({
  colors,
  brands,
  subcategories,
  specs,
}: FilterSectionProps) {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  const [openSections, setOpenSections] = useState({
    category: true,
    price: true,
    brand: true,
    color: true,
    condition: true,
    size: false,
  });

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
      {subcategories.length > 0 && (
        <div>
          <p className={style.title}> Alt kataqoriya</p>
          <div className={style.subtitle}>
            {subcategories.map((item: any) => {
              return <p key={item.id}>{item.name}</p>;
            })}
          </div>
        </div>
      )}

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
      {colors.length > 0 && (
        <FilterSection
          title="Rəng"
          items={colors}
          selectedItems={selectedColors}
          handleSelect={(item) => handleSelect("color", item)}
          toggleSection={toggleSection}
          openSections={openSections}
          category="color"
          isMultipleSelect={false}
          fieldName="color_name"
        />
      )}
      {brands.length > 0 && (
        <FilterSection
          title="Brand"
          items={brands}
          selectedItems={selectedBrands}
          handleSelect={(item) => handleSelect("brand", item)}
          toggleSection={toggleSection}
          openSections={openSections}
          category="brand"
          isMultipleSelect={false}
          fieldName="brand_name"
        />
      )}
      {specs.map((item: any) => {
        return (
          <FilterSection
            key={item.spec_id}
            title={item.spec_name}
            items={item.texts}
            selectedItems={selectedSizes}
            handleSelect={(item) => handleSelect("size", item)}
            toggleSection={toggleSection}
            openSections={openSections}
            category={item.spec_name}
            fieldName="option_text"
          />
        );
      })}
    </div>
  );
}
