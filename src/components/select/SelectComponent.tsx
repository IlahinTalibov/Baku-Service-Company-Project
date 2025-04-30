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
  error?: string
}

const SelectComponent: React.FC<SelectComponentProps> = ({
  label,
  name,
  options,
  value,
  defaultValue,
  placeholder = "Seçim yapınız...",
  error,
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
      {error ? (
        <p
          className={`${styles.errorMessage} ${error ? styles.visible : styles.hidden
            }`}
        >
          {error}
        </p>
      ) : (
        <p className={styles.hidden}>empty</p>
      )}
    </div>
  );
};

export default SelectComponent;
