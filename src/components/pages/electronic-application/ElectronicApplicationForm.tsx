import React, { useEffect, useState } from "react";
import style from "./ElectronicApplication.module.scss";
import RepairForm from "./forms/RepairForm";
import OfferComplaintForm from "./forms/OfferComplaintForm";
import AccessoryOrderForm from "./forms/AccessoryOrderForm";
import SelectedServices from "../services/ServicesServices/ServicesServis";
interface Service {
  // Define the properties of a service object here
  id: number;
  name: string;
  // other properties
}
export default function ElectronicApplicationForm() {
  const [activeTab, setActiveTab] = useState("repair");
  const [formValues, setFormValues] = useState({
    full_name: "",
    email: "",
    subcategory_id: undefined,
    model: "",
    // deviceProblem: "",
    service_type: null,
    note: "",
    number_prefix: "994",
    number: "",
    address: "",
    problem: "",
    category_id: 1,
    model_number: "",
    image: "",
    text:""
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
    value: any;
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
      subcategory_id: undefined,
      model: "",
      // deviceProblem: "",
      service_type: null,
      note: "",
      number_prefix: "994",
      number: "",
      address: "",
      problem: "",
      category_id: 1,
      model_number: "",
      image: "",
      text:""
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
            // servicesOrder={servicesOrder}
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
