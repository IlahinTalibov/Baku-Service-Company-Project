import React from "react";
import InputComponent from "../../../input/InputComponent";
import SelectComponent from "../../../select/SelectComponent";
import style from "../ElectronicApplication.module.scss";
import PhoneInputComponent from "../../../input-phone-component/PhoneInputComponent";
import SelectedServices from "../../services/ServicesServices/ServicesServis";

const productOptions = [
  { value: 1, label: "Texnikanın quraşdırılması" },
  { value: 2, label: "Texnikanın təmiri" },
];

const serviceTypeOptions = [
  { value: 1, label: "Quraşdırma" },
  { value: 2, label: "Təmir" },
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
    full_name: string;
    email: string;
    subcategory_id: number;
    model: string;
    problem: string;
    service_type: number;
    note: string;
    number_prefix: string;
    number: string;
    address: string;
  };
}

export default function RepairForm({
  handleInputChange,
  handleSelectChange,
  formValues,
}: RepairFormProps) {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const postData = {
      ...formValues,
      service_type: String(formValues.service_type), // ✅ düzəldildi
    };

    try {
      await SelectedServices.PostRepair(postData); // ✅ yalnız bir argument
      alert("Müraciətiniz göndərildi!");
    } catch (error) {
      console.error("Göndərmə zamanı xəta:", error);
      alert("Xəta baş verdi!");
    }
  };

  return (
    <form onSubmit={handleSubmit} className={style.form_content}>
      <div className={style.display_flex}>
        <div style={{ flex: 1 }}>
          <InputComponent
            label="Ad, soyad"
            type="text"
            name="full_name"
            placeholder="example"
            value={formValues.full_name}
            onChange={handleInputChange}
          />
        </div>

        <div style={{ flex: 1 }}>
          <PhoneInputComponent
            label="Nömrə"
            id="phone"
            name="number"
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
          name="subcategory_id"
          options={productOptions}
          value={formValues.subcategory_id}
          onChange={(value) =>
            handleSelectChange({ name: "subcategory_id", value })
          }
          placeholder="Seçin"
        />

        <InputComponent
          label="Cihazın modeli"
          type="text"
          name="model"
          placeholder="example"
          value={formValues.model}
          onChange={handleInputChange}
        />

        <InputComponent
          label="Problemi"
          type="text"
          name="problem"
          placeholder="example"
          value={formValues.problem}
          onChange={handleInputChange}
        />
      </div>

      <div className={style.display_flex} style={{ alignItems: "flex-end" }}>
        <SelectComponent
          label="Xidmət növü"
          name="service_type"
          options={serviceTypeOptions}
          value={formValues.service_type}
          onChange={(value) =>
            handleSelectChange({ name: "service_type", value })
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
        <InputComponent
          label="Ünvan"
          type="text"
          name="address"
          placeholder="address"
          value={formValues.address}
          onChange={handleInputChange}
        />
      </div>

      <button type="submit" className={style.submit_button}>
        Göndər
      </button>
    </form>
  );
}
