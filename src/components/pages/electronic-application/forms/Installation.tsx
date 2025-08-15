import React, { useEffect, useMemo, useState } from "react";
import InputComponent from "../../../input/InputComponent";
import SelectComponent from "../../../select/SelectComponent";
import style from "../ElectronicApplication.module.scss";
import PhoneInputComponent from "../../../input-phone-component/PhoneInputComponent";
import SelectedServices from "../../services/ServicesServices/ServicesServis";
import { Modal } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../../redux/store";
import SuccessModalMessage from "../../../modalMessage/SuccesModalMessage";
import InfoModalComponent from "../../../modalMessage/InfoModalMessage";

const productOptions = [
  { value: 1, label: "Texnikanın quraşdırılması" },
  { value: 2, label: "Texnikanın təmiri" },
];

const serviceTypeOptions = [
  { value: 1, label: "Quraşdırma" },
  { value: 2, label: "Təmir" },
];

interface ApiResponse {
  message?: string;
}

interface RepairFormProps {
  handleInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  handleSelectChange: (params: {
    name: string;
    value: string | number | undefined;
  }) => void;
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
    text: string;
    brand_id?: number | undefined;
  };
  userData: any;
}

interface FormErrors {
  [key: string]: string | undefined;
}

interface BrandsData {
  id: number;
  name: string;
}

export default function InstallForm({
  handleInputChange,
  handleSelectChange,
  formValues,
  userData,
}: RepairFormProps) {
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [brands, setBrands] = useState<BrandsData[]>([]);
  const [servicesOrder, setServicesOrder] = useState<
    { id: number; name?: string }[]
  >([]);
  const [resetKey, setResetKey] = useState(0); // For forcing select components to reset

  const translations = useSelector(
    (state: RootState) => state.translations.data
  );

  useEffect(() => {
    handleInputChange({
      target: { name: "service_type", value: 1 },
    } as unknown as React.ChangeEvent<HTMLInputElement>);
  }, []);

  // Pre-fill user data
  useEffect(() => {
    if (userData) {
      handleInputChange({
        target: { name: "full_name", value: userData.name || "" },
      } as React.ChangeEvent<HTMLInputElement>);

      handleInputChange({
        target: { name: "email", value: userData.email || "" },
      } as React.ChangeEvent<HTMLInputElement>);

      handleInputChange({
        target: { name: "number_prefix", value: userData.number_prefix || "" },
      } as React.ChangeEvent<HTMLInputElement>);

      handleInputChange({
        target: { name: "number", value: userData.number || "" },
      } as React.ChangeEvent<HTMLInputElement>);
    }
  }, [userData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    setSuccessMessage(null);

    try {
      const response = await SelectedServices.PostAssembling({
        ...formValues,
        service_type: String(formValues.service_type),
      });

      const apiResponse = response.data as ApiResponse;
      setSuccessMessage(apiResponse.message || translations?.request_success);

      SuccessModalMessage({
        message: apiResponse.message ?? translations?.request_success,
        title: translations.success ?? "",
        okText: translations.okay ?? translations?.okay,
      });

      const currentServiceType = formValues.service_type;
      const resetValues = {
        full_name: "",
        email: "",
        subcategory_id: undefined,
        model: "",
        problem: "",
        note: "",
        number_prefix: "994",
        number: "",
        address: "",
        text: "",
        brand_id: undefined,
        service_type: currentServiceType,
      };

      Object.entries(resetValues).forEach(([fieldName, value]) => {
        if (fieldName === "subcategory_id" || fieldName === "brand_id") {
          handleSelectChange({ name: fieldName, value });
        } else {
          handleInputChange({
            target: { name: fieldName, value },
          } as React.ChangeEvent<HTMLInputElement>);
        }
      });

      setResetKey((prev) => prev + 1);
    } catch (error: any) {
      if (error.response?.data?.errors) {
        const backendErrors = error.response.data.errors;
        const newErrors: FormErrors = {};
        Object.keys(backendErrors).forEach((key) => {
          newErrors[key] = backendErrors[key][0];
        });
        setErrors(newErrors);
      } else {
        setSuccessMessage(null);
        InfoModalComponent({
          message: translations?.login_message,
          title: translations.info,
          okText: translations.okay,
          loginText: translations.login,
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await SelectedServices.ServicesOrder();
        setServicesOrder(res.data.data);
      } catch (error) {}
    };

    fetchData();
    SelectedServices.ServicesOrderBrands().then((res) => {
      setBrands(res.data.data);
    });
  }, []);

  // Remove duplicate services
  const uniqueServicesOrder = useMemo(() => {
    const seen = new Set<number>();
    return servicesOrder.filter((service) => {
      if (seen.has(service.id)) return false;
      seen.add(service.id);
      return true;
    });
  }, [servicesOrder]);

  return (
    <form onSubmit={handleSubmit} className={style.form_content}>
      <div className={style.display_flex}>
        <div style={{ flex: 1 }}>
          <InputComponent
            label={translations?.fullname}
            type="text"
            name="full_name"
            placeholder=""
            value={formValues.full_name}
            onChange={handleInputChange}
            error={errors.full_name}
          />
        </div>

        <div style={{ flex: 1 }}>
          <PhoneInputComponent
            label={translations?.phone_number}
            id="phone"
            name="number"
            placeholder=""
            value={formValues.number}
            onChange={handleInputChange}
            selectedCode={formValues.number_prefix}
            onCodeChange={handleInputChange}
            error={errors.number || errors.number_prefix}
          />
        </div>

        <div style={{ flex: 1 }}>
          <InputComponent
            label={translations?.email}
            type="email"
            name="email"
            placeholder=""
            value={formValues.email}
            onChange={handleInputChange}
            error={errors.email}
          />
        </div>
      </div>

      <div className={style.display_flex}>
        <div style={{ flex: 1 }}>
          <SelectComponent
            key={`subcategory-${resetKey}`}
            label={translations?.device_type}
            name="subcategory_id"
            options={uniqueServicesOrder.map((service) => ({
              value: service.id,
              label: service.name || "",
            }))}
            value={formValues.subcategory_id}
            onChange={(value) =>
              handleSelectChange({ name: "subcategory_id", value })
            }
            placeholder={translations?.select}
            error={errors.subcategory_id}
          />
        </div>
        <div style={{ flex: 1 }}>
          <InputComponent
            label={translations?.device_model}
            type="text"
            name="model"
            placeholder=""
            value={formValues.model}
            onChange={handleInputChange}
            error={errors.model}
          />
        </div>
        <div style={{ flex: 1 }}>
          <InputComponent
            label={translations?.address}
            type="text"
            name="address"
            placeholder=""
            value={formValues.address}
            onChange={handleInputChange}
            error={errors.address}
          />
        </div>
      </div>

      <div className={style.display_flex}>
        <div style={{ flex: 1 }}>
          <SelectComponent
            key={`brand-${resetKey}`}
            label={translations?.device_brand}
            name="brand_id"
            options={brands.map((brand) => ({
              value: brand.id,
              label: brand.name || "",
            }))}
            value={formValues.brand_id}
            onChange={(value) =>
              handleSelectChange({ name: "brand_id", value })
            }
            placeholder={translations?.select}
            error={errors.brand_id}
          />
        </div>
        <div style={{ flex: 1 }}>
          <InputComponent
            label={translations?.note}
            type="text"
            name="text"
            placeholder=""
            value={formValues.text}
            onChange={handleInputChange}
            error={errors.text}
          />
        </div>
        <div style={{ flex: 1 }}>
          <button
            type="submit"
            className={style.submit_button}
            disabled={isSubmitting}
          >
            {isSubmitting ? translations?.loading : translations?.send}
          </button>
        </div>
      </div>
    </form>
  );
}
