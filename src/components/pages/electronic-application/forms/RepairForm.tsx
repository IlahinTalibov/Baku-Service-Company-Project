import React, { useEffect, useState } from "react";
import InputComponent from "../../../input/InputComponent";
import SelectComponent from "../../../select/SelectComponent";
import style from "../ElectronicApplication.module.scss";
import PhoneInputComponent from "../../../input-phone-component/PhoneInputComponent";
import SelectedServices from "../../services/ServicesServices/ServicesServis";
import { Modal } from "antd"; // Ant Design Modal'ı import et
import { fetchUserData } from "../../../../redux/Slices/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../../redux/store";
import SuccessModalMessage from "../../../modalMessage/SuccesModalMessage";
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
  // digər fieldlər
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
interface FormData {
  full_name: string;
  number_prefix: string;
  number: string;
  email: string;
  text: string;
}

export default function RepairForm({
  handleInputChange,
  handleSelectChange,
  formValues,
}: // servicesOrder
RepairFormProps) {
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const dispatch = useDispatch<AppDispatch>(); // `AppDispatch` tipini əlavə edirik
  const userData = useSelector((state: RootState) => state.user.userData);

  useEffect(() => {
    dispatch(fetchUserData()); // `fetchUserData` action-u ilə məlumatları çəkmək
  }, [dispatch]);

  useEffect(() => {
    if (userData) {
      handleInputChange({
        target: {
          name: "full_name",
          value: `${userData.name} ` || "",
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    setSuccessMessage(null); // Reset success message on new submission

    try {
      const response = await SelectedServices.PostRepair({
        ...formValues,
        service_type: String(formValues.service_type),
      });

      const apiResponse = response.data as ApiResponse;
      setSuccessMessage(
        apiResponse.message || "Müraciətiniz uğurla göndərildi!"
      );
      // showSuccessModal(apiResponse.message);
      SuccessModalMessage({
         message: apiResponse.message ?? "Müraciətiniz uğurla göndərildi!",
         title: translations.success ?? "",
         okText: translations.okay ?? "oxudum",
      });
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
        showWarningModalForlogin(
          "Səbətinizə və ya sevimlilərinize məhsul əlavə etməmisdən əvvəl kabinetinizə daxil olun"
        );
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
      // setServicesOrder(res);
      console.log("salam",res.data.data)
      setServicesOrder(res.data.data);
    } catch (error) {
      // console.log(error)
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const translations = useSelector(
    (state: RootState) => state.translations.data
  );

  

  const showWarningModalForlogin = (message: string) => {
    Modal.warning({
      title: "Məlumat",
      content: (
        <div className={style.ModalErrorLogout}>
          <p>{message}</p>
          <div>
            <button
              onClick={() => (window.location.href = "/login")}
              style={{
                color: "blue",
                cursor: "pointer",
                border: "none",
                background: "none",
                marginTop: "",
              }}
            >
              {translations.login}
            </button>
          </div>
        </div>
      ),
      okText: translations.okay,
      onOk() {},
    });
  };

  return (
    <form onSubmit={handleSubmit} className={style.form_content}>
      <div className={style.display_flex}>
        <div style={{ flex: 1 }}>
          <InputComponent
            label="Ad, soyad"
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
            placeholder=""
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
            label: service.name || "Ad yoxdur",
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
          placeholder=""
          value={formValues.model}
          onChange={handleInputChange}
          error={errors.model}
        />

        <InputComponent
          label="Problemi"
          type="text"
          name="problem"
          placeholder=""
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
          name="text"
          placeholder=""
          value={formValues.text}
          onChange={handleInputChange}
          error={errors.text}
        />

        <InputComponent
          label="Ünvan"
          type="text"
          name="address"
          placeholder=""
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
