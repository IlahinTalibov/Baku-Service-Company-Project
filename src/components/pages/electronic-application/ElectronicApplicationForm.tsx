import React, { useEffect, useState } from "react";
import style from "./ElectronicApplication.module.scss";
import RepairForm from "./forms/RepairForm";
import OfferComplaintForm from "./forms/OfferComplaintForm";
import AccessoryOrderForm from "./forms/AccessoryOrderForm";

export default function ElectronicApplicationForm() {
  const [activeTab, setActiveTab] = useState("repair");
  const [formValues, setFormValues] = useState({
    full_name: "",
    email: "",
    subcategory_id: 1,
    model: "",
    // deviceProblem: "",
    service_type: 1,
    note: "",
    number_prefix: "",
    number: "",
    address: "",
    problem: "",
    category_id:1,
    model_number:"",
    image:""
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (e.target instanceof HTMLSelectElement) {
      setFormValues((prevValues) => ({
        ...prevValues,
        [name]: value,
      }));
    } else {
      setFormValues((prevValues) => ({
        ...prevValues,
        [name]: value,
      }));
    }
  };

  const handleSelectChange = ({
    name,
    value,
  }: {
    name: string;
    value: string | number;
  }) => {
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };

  useEffect(() => {
    setFormValues({
      full_name: "",
      email: "",
      subcategory_id: 1,
      model: "",
      // deviceProblem: "",
      service_type:1 ,
      note: "",
      number_prefix: "",
      number: "",
      address: "",
      problem: "",
      category_id:1,
      model_number:"",
      image:""
    });
  }, [activeTab]);

  return (
    <div className={style.form_container}>
      <h2>Təmir üçün elektron müraciət</h2>
      <p>
        Siz formu dolduraraq təmir üçün müraciət edə bilərsiniz. Əməkdaşlarımız
        qısa zamanda əlaqə saxlayacaq.
      </p>

      {/* Tab Buttons */}
      <div className={style.tabs}>
        <button
          className={`${style.tab_button} ${activeTab === "repair" ? style.active : ""
            }`}
          onClick={() => setActiveTab("repair")}
        >
          Təmir və quraşdırma
        </button>
        <button
          className={`${style.tab_button} ${activeTab === "accessory" ? style.active : ""
            }`}
          onClick={() => setActiveTab("accessory")}
        >
          Aksesuara sifarişi və alış
        </button>
        <button
          className={`${style.tab_button} ${activeTab === "complaint" ? style.active : ""
            }`}
          onClick={() => setActiveTab("complaint")}
        >
          Təklif və şikayət
        </button>
      </div>

      {/* Form */}
      <div className={style.form}>
        {activeTab === "repair" && (
          <RepairForm
            handleInputChange={handleInputChange}
            handleSelectChange={handleSelectChange}
            formValues={formValues}
          />
        )}

        {activeTab === "accessory" && (
          <AccessoryOrderForm
            handleInputChange={handleInputChange}
            handleSelectChange={handleSelectChange}
            formValues={formValues}
          />
        )}

        {activeTab === "complaint" && (
          <OfferComplaintForm
            handleInputChange={handleInputChange}
            handleSelectChange={handleSelectChange}
            formValues={formValues}
          />
        )}
      </div>
    </div>
  );
}
