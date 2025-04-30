import React, { useState } from "react";
import InputComponent from "../../../input/InputComponent";
import SelectComponent from "../../../select/SelectComponent";
import style from "../ElectronicApplication.module.scss";
import PhoneInputComponent from "../../../input-phone-component/PhoneInputComponent";
import ContactServices from "../../../../pages/contact/ContactServices/ContactServices";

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
    subcategory_id: undefined;
    model: string;
    problem: string;
    service_type: any;
    note: string;
    number_prefix: string;
    number: string;
    address: string;
    text:string
  };
}

interface FormErrors {
  full_name?: string;
  email?: string;
  note?: string;
  number_prefix?: string;
  number?: string;
  general?: string;
  text?: string;
  [key: string]: string | undefined;
}

export default function OfferComplaintForm({
  formValues,
  handleInputChange,
  handleSelectChange,
}: OfferComplaintFormProps) {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({}); // Clear previous errors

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
      // Optionally clear form or show success message
    } catch (error: any) {
      console.error("Error:", error);
      setLoading(false);

      if (error.response?.data?.errors) {
        // Handle backend validation errors
        const backendErrors = error.response.data.errors;
        const newErrors: FormErrors = {};

        Object.keys(backendErrors).forEach(key => {
          newErrors[key] = backendErrors[key][0]; // Take the first error message
        });

        setErrors(newErrors);
      } else {
        // Handle other types of errors
        setErrors({
          general: "Bir xəta baş verdi, zəhmət olmasa yenidən cəhd edin."
        });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className={style.form_content}>
      <div className={style.display_flex}>
        <div style={{ flex: 1 }}>
          <InputComponent
            label="Ad,soyad"
            type="text"
            name="full_name"
            placeholder="example"
            value={formValues.full_name}
            onChange={handleInputChange}
            error={errors.full_name}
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
            onCodeChange={(e) => handleInputChange({
              target: {
                name: "number_prefix",
                value: e.target.value,
              },
            } as React.ChangeEvent<HTMLInputElement>)}
            error={errors.number || errors.number_prefix}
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
            error={errors.email}
          />
        </div>
      </div>

      <div className={style.display_flex} style={{ alignItems: "flex-end" }}>
        <InputComponent
          label="Təklif və ya şikayətin məzmunu"
          type="text"
          name="note"
          placeholder="example"
          value={formValues.text}
          onChange={handleInputChange}
          error={errors.note}
        />

        <button
          type="submit"
          className={style.submit_button}
          disabled={loading}
        >
          {loading ? "Yüklənir..." : "Göndər"}
        </button>
      </div>

      {errors.general && (
        <div className={style.error_message}>
          {errors.general}
        </div>
      )}
    </form>
  );
}