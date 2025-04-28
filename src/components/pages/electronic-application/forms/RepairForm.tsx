import React from "react";
import InputComponent from "../../../input/InputComponent";
import SelectComponent from "../../../select/SelectComponent";
import style from "../ElectronicApplication.module.scss";
import PhoneInputComponent from "../../../input-phone-component/PhoneInputComponent";

const options = [
  { value: "1", label: "Texnikanın quraşdırılması" },
  { value: "2", label: "Texnikanın təmiri" },
];

interface RepairFormProps {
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
    nameSurname: string;
    email: string;
    deviceType: number;
    deviceModel: string;
    deviceProblem: string;
    serviceType: number;
    note: string;
    phoneIndex: string;
    phoneNumber: string;
  };
}

export default function RepairForm({
  handleInputChange,
  handleSelectChange,
  formValues,
}: RepairFormProps) {
  return (
    <div className={style.form_content}>
      <div className={style.display_flex}>
        <div style={{ flex: 1 }}>
          <InputComponent
            label="Ad,soyad"
            type="text"
            name="nameSurname"
            placeholder="example"
            value={formValues.nameSurname}
            onChange={handleInputChange}
          />
        </div>

        <div style={{ flex: 1 }}>
          <PhoneInputComponent
            label="Nömrə"
            id="phone"
            name="phone"
            placeholder="00 000 00 00"
            value={formValues.phoneNumber}
            onChange={handleInputChange}
            selectedCode={formValues.phoneIndex}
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
          value={formValues.deviceType}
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
          value={formValues.deviceModel}
          onChange={handleInputChange}
        />

        <InputComponent
          label="Cihazda olan problem"
          type="text"
          name="deviceProblem"
          placeholder="example"
          value={formValues.deviceProblem}
          onChange={handleInputChange}
        />
      </div>

      <div className={style.display_flex} style={{ alignItems: "flex-end" }}>
        <SelectComponent
          label="Xidmət növü"
          name="serviceType"
          options={options}
          value={formValues.serviceType}
          onChange={(value) =>
            handleSelectChange({ name: "serviceType", value })
          }
          placeholder="Seçin"
        />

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
