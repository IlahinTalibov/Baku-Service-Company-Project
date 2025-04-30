import React, { useState } from "react";
import MinusIcon from "../../../assets/images/product-detail/Minus.svg";
import PlusIcon from "../../../assets/images/product-detail/Plus.svg";
import style from "./products.module.scss";
import FilterSection from "./FilterSection";
import { Slider } from "antd";

interface FilterSectionProps {
  colors: any[];
  brands: any[];
  subcategories: any[];
  specs: any[];
  updateFilters: (newFilters: any) => void;
  currentFilters: any;
}

export default function ProductsFilter({
  colors,
  brands,
  subcategories,
  specs,
  updateFilters,
  currentFilters,
}: FilterSectionProps) {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSpecs, setSelectedSpecs] = useState<Record<string, string[]>>(
    {}
  );

  // Dynamically create initial open sections based on available data
  const createInitialOpenSections = () => {
    const sections: Record<string, boolean> = {
      subcategories: subcategories.length > 0,
      price: true,
      brand: brands.length > 0,
      color: colors.length > 0,
    };

    // Add specs sections (first two open by default)
    specs.forEach((spec, index) => {
      sections[spec.spec_name] = index < 2; // First two specs open
    });

    return sections;
  };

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
      // Handle specs selections
      setSelectedSpecs((prev) => {
        const currentValues = prev[category] || [];
        const newValues = currentValues.includes(item)
          ? currentValues.filter((i) => i !== item)
          : [...currentValues, item];

        // Update API filters for specifications
        const specIndex = specs.findIndex((s) => s.spec_name === category);
        if (specIndex >= 0) {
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

  const handlePriceChange = (min: string, max: string) => {
    updateFilters({
      min_price: min ? Number(min) : null,
      max_price: max ? Number(max) : null,
    });
  };

  const toggleSection = (section: string) => {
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
              alt=""
            />
          </button>
        </div>

        {openSections.price && (
          <div className={style.filter_price_content}>
            <input
              type="text"
              placeholder="20.00 azn"
              className={style.price_input}
              onChange={(e) =>
                handlePriceChange(e.target.value, currentFilters.max_price)
              }
              value={currentFilters.min_price || ""}
            />
            <input
              type="text"
              placeholder="80.000 azn"
              className={style.price_input}
              onChange={(e) =>
                handlePriceChange(currentFilters.min_price, e.target.value)
              }
              value={currentFilters.max_price || ""}
            />
          </div>
        )}
        <Slider
          min={0}
          max={20000}
          defaultValue={10000}
          styles={{
            track: { backgroundColor: "#000" },
            rail: { backgroundColor: "#e0e0e0" },
            handle: { color: "#000" },
          }}
          onChange={(value) =>
            handlePriceChange(currentFilters.min_price, value.toString())
          }
        />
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
    </div>
  );
}
