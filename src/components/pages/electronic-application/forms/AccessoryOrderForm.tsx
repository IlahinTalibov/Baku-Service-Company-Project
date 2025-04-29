import React from "react";
import style from "../ElectronicApplication.module.scss";
import InputComponent from "../../../input/InputComponent";
import PhoneInputComponent from "../../../input-phone-component/PhoneInputComponent";
import SelectComponent from "../../../select/SelectComponent";

const options = [
  { value: "1", label: "Texnikanın quraşdırılması" },
  { value: "2", label: "Texnikanın təmiri" },
];

interface AccessoryOrderFormProps {
  handleInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  handleSelectChange: ({
    name,
    value,
  }: {
    name: string;
    value: string | number;
  }) => void;
  formValues: {
    full_name: string;
    email: string;
    subcategory_id: number;
    model: string;
    problem: string;
    service_type: number;
    note: string;
    number_prefix: string;
    number: string;
    address: string
  };
}

export default function AccessoryOrderForm({
  handleInputChange,
  handleSelectChange,
  formValues,
}: AccessoryOrderFormProps) {
  return (
    <div className={style.form_content}>
      <div className={style.display_flex}>
        <div style={{ flex: 1 }}>
          <InputComponent
            label="Ad,soyad"
            type="text"
            name="nameSurname"
            placeholder="example"
            value={formValues.full_name}
            onChange={handleInputChange}
          />
        </div>

        <div style={{ flex: 1 }}>
          <PhoneInputComponent
            label="Nömrə"
            id="phone"
            name="phone"
            placeholder="00 000 00 00"
            value={formValues.number}
            onChange={handleInputChange}
            selectedCode={formValues.number_prefix}
            onCodeChange={handleInputChange}
          />
        </div>

        <div style={{ flex: 1 }}>
          <InputComponent
            label="E-poçt"
            type="email"
            name="email"
            placeholder="example@gmail.com"
            value={formValues.email}
            onChange={handleInputChange}
          />
        </div>
      </div>

      <div className={style.display_flex}>
        <SelectComponent
          label="Cihazın növü"
          name="deviceType"
          options={options}
          value={formValues.service_type}
          onChange={(value) =>
            handleSelectChange({ name: "deviceType", value })
          }
          placeholder="Seçin"
        />

        <InputComponent
          label="Cihazda modeli"
          type="text"
          name="deviceModel"
          placeholder="example"
          value={formValues.model}
          onChange={handleInputChange}
        />

        <div className={style.custom_file_upload}>
          <span>Tələb olunan aksesuarın şəkli</span>

          <label>
            <input id="file-upload" type="file" />
            Şəkil yükləyin
          </label>
        </div>
      </div>

      <div className={style.display_flex} style={{ alignItems: "flex-end" }}>
        <InputComponent
          label="Qeyd"
          type="text"
          name="note"
          placeholder="example"
          value={formValues.note}
          onChange={handleInputChange}
        />

        <button className={style.submit_button}>Göndər</button>
      </div>
    </div>
  );
}
