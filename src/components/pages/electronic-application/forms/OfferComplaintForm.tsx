import React, { useEffect, useState } from "react";
import InputComponent from "../../../input/InputComponent";
import PhoneInputComponent from "../../../input-phone-component/PhoneInputComponent";
import ContactServices from "../../../../pages/contact/ContactServices/ContactServices";
import style from "../ElectronicApplication.module.scss";
import { useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../../redux/store";
import SuccessModalMessage from "../../../modalMessage/SuccesModalMessage";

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
    text: string;
  };
  userData: any;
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
  userData,
}: OfferComplaintFormProps) {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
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
          name: "number",
          value: userData.number || "",
        },
      } as React.ChangeEvent<HTMLInputElement>);
    }
  }, [userData]);

  //   if (userData) {
  //     handleInputChange({
  //       target: {
  //         name: "full_name",
  //         value: `${userData.name} ${userData.surname}` || ""
  //       }
  //     } as React.ChangeEvent<HTMLInputElement>);

  //     handleInputChange({
  //       target: {
  //         name: "email",
  //         value: userData.email || ""
  //       }
  //     } as React.ChangeEvent<HTMLInputElement>);

  //     handleInputChange({
  //       target: {
  //         name: "number_prefix",
  //         value: userData.number_prefix || ""
  //       }
  //     } as React.ChangeEvent<HTMLInputElement>);

  //     handleInputChange({
  //       target: {
  //         name: "number",
  //         value: userData.number || ""
  //       }
  //     } as React.ChangeEvent<HTMLInputElement>);
  //   }
  // }, [userData]);
  const [formData, setFormData] = useState({
    name: userData?.name || "",
    surname: userData?.surname || "",
    email: userData?.email || "",
    number_prefix: "994",
    number: userData?.number || "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      const response = await ContactServices.PostContact({
        full_name: formValues.full_name,
        number_prefix: formValues.number_prefix,
        number: formValues.number,
        email: formValues.email,
        text: formValues.note,
      });
      console.log("Response:", response);
      setLoading(false);
      SuccessModalMessage({
        message: response.data.message ?? translations?.request_success,
        title: translations?.success ?? "",
        okText: translations?.okay ?? translations?.okay,
      });
    } catch (error: any) {
      console.error("Error:", error);
      setLoading(false);

      if (error.response?.data?.errors) {
        const backendErrors = error.response.data.errors;
        const newErrors: FormErrors = {};

        Object.keys(backendErrors).forEach((key) => {
          newErrors[key] = backendErrors[key][0]; // Take the first error message
        });

        setErrors(newErrors);
      } else {
        // Handle other types of errors
        setErrors({
          general: translations?.error_occured,
        });
      }
    }
  };
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );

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
      </div>
      <div className={style.display_flex}>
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
        <div style={{ flex: 1 }}>
          <InputComponent
            label={translations?.offer_note}
            type="text"
            name="note"
            placeholder=""
            value={formValues.note}
            onChange={handleInputChange}
            error={errors.text}
          />
        </div>
      </div>
      <div className={style.btn}>
        <button
          type="submit"
          className={style.submit_button}
          disabled={loading}
        >
          {loading ? translations?.loading : translations?.send}
        </button>
      </div>

      {errors.general && (
        <div className={style.error_message}>{errors.general}</div>
      )}
    </form>
  );
}
