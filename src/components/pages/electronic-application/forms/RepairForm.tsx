import React, { useEffect, useMemo, useState } from "react";
import InputComponent from "../../../input/InputComponent";
import SelectComponent from "../../../select/SelectComponent";
import style from "../ElectronicApplication.module.scss";
import PhoneInputComponent from "../../../input-phone-component/PhoneInputComponent";
import SelectedServices from "../../services/ServicesServices/ServicesServis";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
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
interface FormData {
  full_name: string;
  number_prefix: string;
  number: string;
  email: string;
  text: string;
}
interface BrandsData {
  id: number;
  name: string;
}

export default function RepairForm({
  handleInputChange,
  handleSelectChange,
  formValues,
  userData,
}: RepairFormProps) {
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [brands, setBrands] = useState<BrandsData[]>([]);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    if (userData) {
      handleInputChange({
        target: {
          name: "full_name",
          value: userData.name || "",
        },
      } as React.ChangeEvent<HTMLInputElement>);

      handleInputChange({
        target: {
          name: "email",
          value: userData.email || "",
        },
      } as React.ChangeEvent<HTMLInputElement>);

      handleInputChange({
        target: {
          name: "number_prefix",
          value: userData.number_prefix || "",
        },
      } as React.ChangeEvent<HTMLInputElement>);

      handleInputChange({
        target: {
          name: "number",
          value: userData.number || "",
        },
      } as React.ChangeEvent<HTMLInputElement>);
    }
  }, [userData]);
  useEffect(() => {
    handleInputChange({
      target: {
        name: "service_type",
        value: 2,
      },
    } as unknown as React.ChangeEvent<HTMLInputElement>);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    setSuccessMessage(null);

    try {
      const response = await SelectedServices.PostRepair({
        ...formValues,
        service_type: String(formValues.service_type),
      });

      const apiResponse = response.data as ApiResponse;
      setSuccessMessage(
        apiResponse.message || "Müraciətiniz uğurla göndərildi!"
      );
      SuccessModalMessage({
        message: apiResponse.message ?? "Müraciətiniz uğurla göndərildi!",
        title: translations?.success ?? "",
        okText: translations?.okay ?? "oxudum",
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
          // Select elementləri üçün handleSelectChange istifadə et
          handleSelectChange({ name: fieldName, value });
        } else {
          // Input elementləri üçün handleInputChange istifadə et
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
          message:
            "Səbətinizə və ya sevimlilərinize məhsul əlavə etməmisdən əvvəl kabinetinizə daxil olun",
          title: translations?.info,
          okText: translations?.okay,
          loginText: translations?.login,
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const [servicesOrder, setServicesOrder] = useState<
    { id: number; name?: string }[]
  >([]);

  const fetchData = async () => {
    try {
      const res = await SelectedServices.ServicesOrder();
      setServicesOrder(res.data.data);
    } catch (error) {}
  };
  useEffect(() => {
    fetchData();
  }, []);

  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
  const uniqueServicesOrder = useMemo(() => {
    const seen = new Set<number>();
    return servicesOrder.filter((service) => {
      if (seen.has(service.id)) return false;
      seen.add(service.id);
      return true;
    });
  }, [servicesOrder]);
  useEffect(() => {
    SelectedServices.ServicesOrderBrands().then((res) => {
      console.log(res.data.data);
      setBrands(res.data.data);
    });
  }, []);

  return (
    <form onSubmit={handleSubmit} className={style.form_content}>
      <div className={style.display_flex}>
        <div style={{ flex: 1 }}>
          <InputComponent
            label={translations.fullname}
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
            label={translations.phone_number}
            id="phone"
            name="number"
            placeholder="00 000 00 00"
            value={formValues.number}
            onChange={handleInputChange}
            selectedCode={formValues.number_prefix}
            onCodeChange={handleInputChange}
            error={errors.number || errors.number_prefix}
          />
        </div>

        <div style={{ flex: 1 }}>
          <InputComponent
            label={translations.email}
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
            label={translations.device_type}
            name="subcategory_id"
            options={uniqueServicesOrder.map((service) => ({
              value: service.id,
              label: service.name || "Ad yoxdur",
            }))}
            value={formValues.subcategory_id}
            onChange={(value) =>
              handleSelectChange({ name: "subcategory_id", value })
            }
            placeholder="Seçin"
            error={errors.subcategory_id}
          />
        </div>
        <div style={{ flex: 1 }}>
          <InputComponent
            label={translations.device_model}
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
            label={translations.product_defect}
            type="text"
            name="problem"
            placeholder=""
            value={formValues.problem}
            onChange={handleInputChange}
            error={errors.problem}
          />
        </div>
      </div>
      <div className={style.display_flex}>
        <div style={{ flex: 1 }}>
          <SelectComponent
            key={`brand-${resetKey}`}
            label={translations.device_brand}
            name="brand_id"
            options={brands.map((brand) => ({
              value: brand.id,
              label: brand.name || "Ad yoxdur",
            }))}
            value={formValues.brand_id}
            onChange={(value) =>
              handleSelectChange({ name: "brand_id", value })
            }
            placeholder="Seçin"
            error={errors.brand_id}
          />
        </div>
        <div style={{ flex: 1 }}>
          <InputComponent
            label={translations.address}
            type="text"
            name="address"
            placeholder=""
            value={formValues.address}
            onChange={handleInputChange}
            error={errors.address}
          />
        </div>
        <div style={{ flex: 1 }}>
          <InputComponent
            label={translations.note}
            type="text"
            name="text"
            placeholder=""
            value={formValues.text}
            onChange={handleInputChange}
            error={errors.text}
          />
        </div>

        {/* <InputComponent
          label="Ünvan"
          type="text"
          name="address"
          placeholder=""
          value={formValues.address}
          onChange={handleInputChange}
          error={errors.address}
        /> */}
      </div>
      <div className={style.btn}>
        <button
          type="submit"
          className={style.submit_button}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Göndərilir..." : "Göndər"}
        </button>
      </div>
    </form>
  );
}
