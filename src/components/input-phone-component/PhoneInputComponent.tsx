import React from "react";
import styles from "./PhoneInputComponent.module.scss";

interface PhoneInputProps {
  label: string;
  id: string;
  name: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  countryCodes: string[];
  selectedCode: string;
  onCodeChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const PhoneInputComponent: React.FC<PhoneInputProps> = ({
  label,
  id,
  name,
  placeholder,
  value,
  onChange,
  countryCodes,
  selectedCode,
  onCodeChange,

}) => {
  return (
    <div className={styles.phoneInput}>
      <label className={styles.labelInput} htmlFor={id}>
        {label}
      </label>
      <div className={styles.phoneInputGroup}>
        <select
          className={styles.phoneCodeSelect}
          value={selectedCode}
          onChange={onCodeChange}
        >
          {countryCodes.map((code) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
        </select>
        <input
          type="tel"
          id={id}
          name={name}
          placeholder={placeholder}
          className={styles.liveSupportFormInput}
          value={value}
          onChange={onChange}
        />
      </div>
    </div>
  );
};

export default PhoneInputComponent;
