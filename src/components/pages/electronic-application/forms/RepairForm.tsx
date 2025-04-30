import React, { useEffect, useState } from "react";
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
  handleSelectChange: (params: { name: string; value: string | number | undefined }) => void;
  formValues: {
    full_name: string;
    email: string;
    subcategory_id: number | undefined;
    model: string;
    problem: string;
    service_type: any;
    note: string;
    number_prefix: string;
    number: string;
    address: string;
    // servicesOrder: { id: number; name?: string }[];
  };
}

interface FormErrors {
  full_name?: string;
  email?: string;
  subcategory_id?: string;
  model?: string;
  problem?: string;
  service_type?: any;
  note?: string;
  number_prefix?: string;
  number?: string;
  address?: string;
  [key: string]: string | undefined;
}

export default function RepairForm({
  handleInputChange,
  handleSelectChange,
  formValues,
  // servicesOrder
}: RepairFormProps) {
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      await SelectedServices.PostRepair({
        ...formValues,
        service_type: String(formValues.service_type),
      });
      alert("Müraciətiniz göndərildi!");
    } catch (error: any) {
      if (error.response?.data?.errors) {
        const backendErrors = error.response.data.errors;
        const newErrors: FormErrors = {};

        Object.keys(backendErrors).forEach((key) => {
          newErrors[key] = backendErrors[key][0];
        });

        setErrors(newErrors);
      } else {
        alert("Xəta baş verdi: " + error.message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };


  const [servicesOrder, setServicesOrder] = useState<{ id: number; name?: string }[]>([]);

  const fetchData = async () => {
    try {
      const res = await SelectedServices.ServicesOrder();
      // setServicesOrder(res);
      // console.log(res.data)
      setServicesOrder(res.data)

    } catch (error) {
      // console.log(error)
    }
  };
  useEffect(() => {
    fetchData();
  }, []);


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
            onCodeChange={handleInputChange}
            error={errors.number}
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

      <div className={style.display_flex}>
        <SelectComponent
          label="Cihazın növü"
          name="subcategory_id"
          options={servicesOrder.map((service) => ({
            value: service.id,
            label: service.name || "Ad yoxdur", // əgər 'name' yoxdursa, "Ad yoxdur" göstər
          }))}
          value={formValues.subcategory_id}
          onChange={(value) =>
            handleSelectChange({ name: "subcategory_id", value })
          }
          placeholder="Seçin"
          error={errors.subcategory_id}
        />

        <InputComponent
          label="Cihazın modeli"
          type="text"
          name="model"
          placeholder="example"
          value={formValues.model}
          onChange={handleInputChange}
          error={errors.model}
        />

        <InputComponent
          label="Problemi"
          type="text"
          name="problem"
          placeholder="example"
          value={formValues.problem}
          onChange={handleInputChange}
          error={errors.problem}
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
          error={errors.service_type}

        />

        <InputComponent
          label="Qeyd"
          type="text"
          name="note"
          placeholder="example"
          value={formValues.note}
          onChange={handleInputChange}
          error={errors.note}
        />

        <InputComponent
          label="Ünvan"
          type="text"
          name="address"
          placeholder="address"
          value={formValues.address}
          onChange={handleInputChange}
          error={errors.address}
        />
      </div>

      <button
        type="submit"
        className={style.submit_button}
        disabled={isSubmitting}
      >
        {isSubmitting ? "Göndərilir..." : "Göndər"}
      </button>
    </form>
  );
}
