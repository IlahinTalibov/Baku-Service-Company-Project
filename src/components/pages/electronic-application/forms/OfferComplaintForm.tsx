import React, { useState } from "react";
import InputComponent from "../../../input/InputComponent";
import SelectComponent from "../../../select/SelectComponent";
import style from "../ElectronicApplication.module.scss";
import PhoneInputComponent from "../../../input-phone-component/PhoneInputComponent";
import ContactServices from "../../../../pages/contact/ContactServices/ContactServices";
// import { ContactServices } from "../../../services/ContactServices"; // Import the service

const options = [
  { value: "1", label: "Texnikanın quraşdırılması" },
  { value: "2", label: "Texnikanın təmiri" },
];

interface OfferComplaintFormProps {
  handleInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  handleSelectChange: (args: { name: string; value: string | number }) => void;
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

export default function OfferComplaintForm({
  formValues,
  handleInputChange,
  handleSelectChange,
}: OfferComplaintFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await ContactServices.PostContact({
        full_name: formValues.full_name,
        number_prefix: formValues.number_prefix,
        number: formValues.number,
        email: formValues.email,
        text: formValues.note,
      });
      console.log("Response:", response);
      // Success message or action
      setLoading(false);
      // Optionally, show a success modal or feedback to the user
    } catch (error) {
      console.error("Error:", error);
      setError("Bir xəta baş verdi, zəhmət olmasa yenidən cəhd edin.");
      setLoading(false);
    }
  };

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

      <div className={style.display_flex} style={{ alignItems: "flex-end" }}>
        <InputComponent
          label="Təklif və ya şikayətin məzmunu"
          type="text"
          name="note"
          placeholder="example"
          value={formValues.note}
          onChange={handleInputChange}
        />

        <button
          className={style.submit_button}
          onClick={handleSubmit}
          disabled={loading} // Disable submit button while loading
        >
          {loading ? "Yüklənir..." : "Göndər"}
        </button>
      </div>

      {error && <p className={style.errorMessage}>{error}</p>} {/* Display error message */}
    </div>
  );
}
