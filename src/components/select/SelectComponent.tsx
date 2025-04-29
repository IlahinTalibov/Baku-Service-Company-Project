import React from "react";
import styles from "./selectComponent.module.scss";
import { Select } from "antd";

interface SelectOption {
  value: string | number;
  label: string;
}

interface SelectComponentProps {
  label: string;
  name: string;
  options: SelectOption[];
  value?: string | number;
  defaultValue?: string | number;
  placeholder?: string;
  onChange: (value: string | number) => void;
}

const SelectComponent: React.FC<SelectComponentProps> = ({
  label,
  name,
  options,
  value,
  defaultValue,
  placeholder = "Seçim yapınız...",
  onChange,
}) => {
  return (
    <div className={styles.select_container}>
      <p className={styles.select_text}>{label}</p>
      <div>
        <Select
          defaultValue={defaultValue}
          onChange={(value) => onChange(value as string | number)}
          options={options}
          placeholder={placeholder}
        />
      </div>
    </div>
  );
};

export default SelectComponent;
