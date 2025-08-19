import React, { useState } from "react";
import MinusIcon from "../../../assets/images/product-detail/Minus.svg";
import PlusIcon from "../../../assets/images/product-detail/Plus.svg";
import style from "./products.module.scss";
import FilterSection from "./FilterSection";
import { Slider } from "antd";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";

interface FilterSectionProps {
  min_price: number;
  max_price: number;
  colors: any[];
  brands: any[];
  subcategories: any[];
  specs: any[];
  updateFilters: (newFilters: any) => void;
  currentFilters: any;
  products?: any[];
}

export default function ProductsFilter({
  min_price,
  max_price,
  colors,
  brands,
  subcategories,
  specs,
  updateFilters,
  currentFilters,
  products = [],
}: FilterSectionProps) {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSpecs, setSelectedSpecs] = useState<Record<string, string[]>>(
    {}
  );
  const createInitialOpenSections = () => {
    const sections: Record<string, boolean> = {
      subcategories: subcategories.length > 0,
      price: true,
      brand: brands.length > 0,
      color: colors.length > 0,
    };
    specs.forEach((spec, index) => {
      sections[spec.spec_name] = index < 2;
    });

    return sections;
  };
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
  const [openSections, setOpenSections] = useState(createInitialOpenSections);
  const handleSelect = (category: string, item: any) => {
    if (category === "brand") {
      const newBrands = selectedBrands.includes(item) ? [] : [item];
      setSelectedBrands(newBrands);
      updateFilters({ brand_id: newBrands[0]?.brand_id || null });
    } else if (category === "color") {
      const newColors = selectedColors.includes(item) ? [] : [item];
      setSelectedColors(newColors);
      updateFilters({ color_id: newColors[0]?.color_id });
    } else {
      setSelectedSpecs((prev) => {
        const currentValues = prev[category] || [];
        const newValues = currentValues.includes(item)
          ? currentValues.filter((i) => i !== item)
          : [...currentValues, item];

        const specIndex = specs.findIndex((s) => s.spec_name === category);

        // Check if all specs are empty
        const allSpecsEmpty = specs.every((spec, idx) => {
          if (idx === specIndex) {
            return newValues.length === 0;
          } else {
            const currentSpecValues = prev[spec.spec_name] || [];
            return currentSpecValues.length === 0;
          }
        });

        if (allSpecsEmpty) {
          // Clear all specs filters
          updateFilters({ specification: [] });
        } else if (specIndex >= 0) {
          const newSpecs = [...currentFilters.specification];
          newSpecs[specIndex] = {
            option_id: newValues.map((v) => v.option_id),
          };
          updateFilters({ specification: newSpecs });
        }

        return { ...prev, [category]: newValues };
      });
    }
  };
  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleSliderChange = (value: number[]) => {
    if (value[0] !== currentFilters.min_price) {
      updateFilters({
        min_price: value[0],
        max_price: currentFilters.max_price,
      });
    } else if (value[1] !== currentFilters.max_price) {
      updateFilters({
        min_price: currentFilters.min_price,
        max_price: value[1],
      });
    }
  };
  const handleMinInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "") {
      updateFilters({
        min_price: null,
        max_price: currentFilters.max_price,
      });
      return;
    }
    const numValue = Number(value);
    if (!isNaN(numValue)) {
      updateFilters({
        min_price: numValue,
        max_price: currentFilters.max_price,
      });
    }
  };

  const handleMaxInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "") {
      updateFilters({
        min_price: currentFilters.min_price,
      });
      return;
    }
    const numValue = Number(value);
    if (!isNaN(numValue)) {
      updateFilters({
        min_price: currentFilters.min_price,
        max_price: numValue,
      });
    }
  };

  return (
    <div className={style.filter_container}>
      {subcategories.length > 0 && (
        <div>
          <p className={style.title}> {translations.subcategories}</p>
          <div className={style.subtitle}>
            {subcategories.map((item: any) => {
              return (
                <Link
                  className={style.link}
                  to={`/products/${item.id}`}
                  key={item.id}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <div
          className={style.filter_header}
          onClick={() => toggleSection("price")}
        >
          <p className={style.title}>{translations?.price}</p>
          <button style={{ width: "28px", height: "28px" }}>
            <img
              style={{ objectFit: "contain", width: "100%", height: "100%" }}
              src={openSections.price ? MinusIcon : PlusIcon}
              alt=""
            />
          </button>
        </div>

        {openSections.price && (
          <div>
            <div className={style.filter_price_content}>
              <input
                type="number"
                placeholder={`${min_price} azn`}
                className={style.price_input}
                onChange={handleMinInputChange}
                value={currentFilters.min_price || ""}
              />
              <input
                type="number"
                placeholder={`${max_price} azn`}
                className={style.price_input}
                onChange={handleMaxInputChange}
                value={currentFilters.max_price || ""}
              />
            </div>
            <div style={{ marginTop: "30px" }}>
              <Slider
                range
                value={[
                  currentFilters.min_price || min_price,
                  currentFilters.max_price || max_price,
                ]}
                styles={{
                  track: { backgroundColor: "#000" },
                  rail: { backgroundColor: "#e0e0e0" },
                  handle: { color: "#000" },
                }}
                onChange={handleSliderChange}
              />
            </div>
          </div>
        )}
      </div>

      {colors.length > 0 && (
        <FilterSection
          title={translations?.color}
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
          title={translations?.brand}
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

      {specs.map((spec) => (
        <FilterSection
          key={spec.spec_id}
          title={spec.spec_name}
          items={spec.texts}
          selectedItems={selectedSpecs[spec.spec_name] || []}
          handleSelect={(item) => handleSelect(spec.spec_name, item)}
          toggleSection={toggleSection}
          openSections={openSections}
          category={spec.spec_name}
          isMultipleSelect={true}
          fieldName="option_text"
        />
      ))}
      <div className={style.bottom_spacer}></div>
    </div>
  );
}
