import React, { useEffect, useState } from "react";
import style from "../ElectronicApplication.module.scss";
import InputComponent from "../../../input/InputComponent";
import PhoneInputComponent from "../../../input-phone-component/PhoneInputComponent";
import SelectComponent from "../../../select/SelectComponent";
import { ServicesProvider } from "../../services/ServicrsProvider/ServicesProvider";
import { Modal } from "antd"; // Ant Design Modal'ı import et
import SelectedServices from "../../services/ServicesServices/ServicesServis";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../../redux/store";
import { fetchUserData } from "../../../../redux/Slices/userSlice";

const options = [
  { value: "1", label: "Texnikanın quraşdırılması" },
  { value: "2", label: "Texnikanın təmiri" },
];

interface AccessoryOrderFormProps {
  handleInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  handleSelectChange: (params: {
    name: string;
    value: string | number;
  }) => void;
  formValues: {
    full_name: string;
    email: string;
    note: string;
    number_prefix: string;
    number: string;
    category_id: number;
    model_number: string;
    image: string;
    service_type?: any;
    address?: string;
  };
}

interface FormErrors {
  full_name?: string;
  email?: string;
  note?: string;
  number_prefix?: string;
  number?: string;
  category_id?: string;
  model_number?: string;
  image?: string;
  service_type?: any;
  address?: string;
  [key: string]: string | undefined;
}

export default function AccessoryOrderForm({
  handleInputChange,
  handleSelectChange,
  formValues,
}: AccessoryOrderFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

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
          value: `${userData.name} ${userData.surname}` || "",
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

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const base64 = await convertToBase64(file);
      handleInputChange({
        target: {
          name: "image",
          value: base64 as string,
        },
      } as React.ChangeEvent<HTMLInputElement>);
    }
  };

  const convertToBase64 = (
    file: File
  ): Promise<string | ArrayBuffer | null> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({}); // Clear previous errors

    const postData = {
      full_name: formValues.full_name,
      email: formValues.email,
      model_number: formValues.model_number,
      service_type: formValues.service_type,
      note: formValues.note,
      number_prefix: formValues.number_prefix,
      number: formValues.number,
      address: formValues.address,
      category_id: formValues.category_id,
      image: formValues.image,
    };

    try {
      const response = await ServicesProvider.PostOrder(postData);
      console.log("Order successful", response);
      setIsLoading(false);
      showSuccessModal(response.data.message);
    } catch (error: any) {
      console.error("Error submitting order", error);
      setIsLoading(false);

      if (error.response?.data?.errors) {
        // Handle backend validation errors
        const backendErrors = error.response.data.errors;
        const newErrors: FormErrors = {};

        Object.keys(backendErrors).forEach((key) => {
          newErrors[key] = backendErrors[key][0]; // Take the first error message
        });

        setErrors(newErrors);
      } else {
        // Handle other types of errors
        // setErrors({
        //   general: "Göndərilmə zamanı xəta baş verdi. Zəhmət olmasa yenidən cəhd edin."
        // });
        showWarningModalForlogin(
          "Səbətinizə və ya sevimlilərinize məhsul əlavə etməmisdən əvvəl kabinetinizə daxil olun"
        );
      }
    }
  };

  const translations = useSelector(
    (state: RootState) => state.translations.data
  );

  const showSuccessModal = (message: any) => {
    Modal.success({
      title: translations.success,
      content: message,
      okText: translations.okay,
      onOk() {},
    });
  };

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
              Daxil ol
            </button>
          </div>
        </div>
      ),
      okText: translations.okay,
      onOk() {},
    });
  };
  const [servicesOrder, setServicesOrder] = useState<
    { id: number; name?: string }[]
  >([]);

  const fetchData = async () => {
    try {
      const res = await SelectedServices.ServicesOrder();
      // setServicesOrder(res);
      // console.log(res.data)
      setServicesOrder(res.data);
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
            label="Ad,soyad"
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
            placeholder=""
            value={formValues.number}
            onChange={handleInputChange}
            selectedCode={formValues.number_prefix}
            onCodeChange={(e) =>
              handleInputChange({
                target: {
                  name: "number_prefix",
                  value: e.target.value,
                },
              } as React.ChangeEvent<HTMLInputElement>)
            }
            error={errors.number || errors.number_prefix}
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
          name="category_id"
          options={servicesOrder.map((service) => ({
            value: service.id,
            label: service.name || "Ad yoxdur",
          }))}
          value={formValues.category_id}
          onChange={(value) =>
            handleSelectChange({ name: "category_id", value })
          }
          placeholder="Seçin"
          error={errors.category_id}
        />

        <InputComponent
          label="Cihazın modeli"
          type="text"
          name="model_number"
          placeholder=""
          value={formValues.model_number}
          onChange={handleInputChange}
          error={errors.model_number}
        />

        <div className={style.custom_file_upload}>
          <span>Tələb olunan aksesuarın şəkli</span>
          <label>
            <input
              id="file-upload"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />
            Şəkil yükləyin
          </label>
          {errors.image && (
            <p className={style.error_message}>{errors.image}</p>
          )}
          {formValues.image && (
            <div style={{ marginTop: "10px" }}>
              <img
                src={formValues.image}
                alt="Preview"
                style={{ maxWidth: "100px", maxHeight: "100px" }}
              />
            </div>
          )}
        </div>
      </div>

      <div className={style.display_flex} style={{ alignItems: "flex-end" }}>
        <InputComponent
          label="Ünvan"
          type="text"
          name="address"
          placeholder=""
          value={formValues.address || ""}
          onChange={handleInputChange}
          error={errors.address}
        />

        <InputComponent
          label="Qeyd"
          type="text"
          name="note"
          placeholder=""
          value={formValues.note}
          onChange={handleInputChange}
          error={errors.note}
        />

        <button
          type="submit"
          className={style.submit_button}
          disabled={isLoading}
        >
          {isLoading ? "Yüklənir..." : "Göndər"}
        </button>
      </div>

      {errors.general && (
        <div className={style.error_message}>{errors.general}</div>
      )}
    </form>
  );
}
