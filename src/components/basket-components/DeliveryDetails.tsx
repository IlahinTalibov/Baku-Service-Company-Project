import React, { useState } from "react";
import style from "../basket/basketPage.module.scss";
import BranchModal from "./BranchModal";
import InputComponent from "../input/InputComponent";
import PhoneInputComponent from "../input-phone-component/PhoneInputComponent";
import PlusSvg from "../../assets/images/product-detail/PlusSvg.svg";
import CaretDown from "../../assets/images/product-detail/CaretDown.svg";
import CheckBox from "../../assets/images/basket/Checkbox.png";

const DeliveryDetails = () => {
  const [deliveryOption, setDeliveryOption] = useState("branch");
  const [isModalOpen, setModalOpen] = useState(false);
  const [isAddressModal, setIsAddressModal] = useState(false);
  const [address, setAddress] = useState<{}[]>([]);

  const [formData, setFormData] = useState({
    name: "",
    finCode: "",
    address: "",
    countryCode: "",
    phone: "",
  });

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    setAddress((prev) => [...prev, formData]);
  };

  return (
    <div>
      <p className={style.delivery_title}>Təslimat ünvanı</p>

      <div className={style.delivery_form}>
        <div className={style.form_header}>
          <div
            className={style.delivery_branch_address}
            style={{
              flexDirection: address.length > 0 ? "column" : "row",
            }}
          >
            <div className={style.basket_common_cont} style={{ flex: 1 }}>
              <button
                className={style.branch_address_btn}
                onClick={() => setModalOpen(true)}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "14px" }}
                >
                  <div className={style.check_box}>
                    {deliveryOption === "branch" && <img src={CheckBox} />}
                  </div>

                  <div style={{ textAlign: "start" }}>
                    <p>Filialdan təslim al</p>

                    <span>Filialı seçmək üçün klikləyin</span>
                  </div>
                </div>

                <div>
                  <img src={CaretDown} />
                </div>
              </button>
            </div>

            <div className={style.basket_common_cont} style={{ flex: 1 }}>
              <button
                onClick={() => {
                  setDeliveryOption("branch");
                  setIsAddressModal(!isAddressModal);
                }}
                className={style.branch_address_btn}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "14px" }}
                >
                  <div className={style.check_box}>
                    {deliveryOption === "branch" && <img src={CheckBox} />}
                  </div>

                  <div style={{ textAlign: "start" }}>
                    <p>Ünvan əlavə et</p>

                    <span>Ünvan əlavə etmək üçün kilikləyin</span>
                  </div>
                </div>

                <div>
                  <img src={PlusSvg} />
                </div>
              </button>
            </div>
          </div>

          {address.length > 0 && (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "15px" }}
            >
              {address.map((item, index) => (
                <div className={style.basket_common_cont} style={{ flex: 1 }}>
                  <button
                    onClick={() => setDeliveryOption("branch")}
                    className={style.branch_address_btn}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "14px",
                      }}
                    >
                      <div className={style.check_box}>
                        <div
                          className={style.check_btn}
                          style={{
                            backgroundColor:
                              deliveryOption === "branch" ? "#000" : "",
                          }}
                        />
                      </div>

                      <div style={{ textAlign: "start" }}>
                        <p>Qeyd olunan ünvan</p>

                        <span>Azer Aliyev 60B, Nasimi, Baku City</span>
                      </div>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {isAddressModal && (
          <div
            className={style.basket_common_cont}
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <div style={{ display: "flex", gap: "24px", width: "100%" }}>
              <InputComponent
                label="Ad, Soyad"
                type="text"
                name="name"
                placeholder="example"
                value={formData.name}
                onChange={handleInputChange}
              />

              <InputComponent
                label="Fin kod"
                type="text"
                name="finCode"
                placeholder="34HPLK"
                value={formData.finCode}
                onChange={handleInputChange}
              />
            </div>

              <InputComponent
                label="Ünvan"
                type="text"
                name="address"
                placeholder="Bakı şəhəri"
                value={formData.address}
                onChange={handleInputChange}
              />

            <div className={style.phone_number_submit}>
              <PhoneInputComponent
                label="Nömrə"
                id="phone"
                name="phone"
                placeholder="00 000 00 00"
                value={formData.phone}
                onChange={handleInputChange}
                selectedCode={formData.countryCode}
                onCodeChange={handleInputChange}
              />

              <button
                onClick={handleSubmit}
                type="submit"
                className={style.submit_button}
              >
                Təsdiqlə
              </button>
            </div>
          </div>
        )}

        <BranchModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
      </div>
    </div>
  );
};

export default DeliveryDetails;
