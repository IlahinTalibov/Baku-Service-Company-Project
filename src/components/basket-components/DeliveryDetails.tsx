import React, { useEffect, useState } from "react";
import style from "../basket/basketPage.module.scss";
import BranchModal from "./BranchModal";
import InputComponent from "../input/InputComponent";
import PhoneInputComponent from "../input-phone-component/PhoneInputComponent";
import PlusSvg from "../../assets/images/product-detail/PlusSvg.svg";
import CaretDown from "../../assets/images/product-detail/CaretDown.svg";
import CheckBox from "../../assets/images/basket/Checked.svg";
import Unchecked from "../../assets/images/basket/unchecked.svg";
import EditIon from "../../assets/images/basket/edit.svg";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../redux/store";
import { fetchUserData } from "../../redux/Slices/userSlice";
interface DeliveryDetailsProps {
  deliveryOption: "branch" | "address" | null;
  setDeliveryOption: (option: "branch" | "address" | null) => void;
  selectedBranch: any;
  setSelectedBranch: (branch: any) => void;
  addressDetails: any;
  setAddressDetails: (details: any) => void;
  setIsAddressConfirmed: (isAddressConfirmed: boolean) => void;
}

const DeliveryDetails = ({
  deliveryOption,
  setDeliveryOption,
  selectedBranch,
  setSelectedBranch,
  addressDetails,
  setAddressDetails,
  setIsAddressConfirmed,
}: DeliveryDetailsProps) => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [isAddressModal, setIsAddressModal] = useState(false);
  const [address, setAddress] = useState<any>(null);
  const [formErrors, setFormErrors] = useState({
    name: "",
    finCode: "",
    address: "",
    phone: "",
  });

  const dispatch = useDispatch<AppDispatch>();
  const userData = useSelector((state: RootState) => state.user.userData);
  const translations = useSelector(
    (state: RootState) => state.translations?.data
  );
  useEffect(() => {
    dispatch(fetchUserData());
  }, [dispatch]);

  useEffect(() => {
    if (userData) {
      setFormData((prev) => ({
        ...prev,
        name: `${userData.name || ""} ${userData.surname || ""}`.trim(),
        phone: userData.number || "",
        finCode: userData.fin || "",
      }));
    }
  }, [userData]);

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
  const handleCodeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData({ ...formData, countryCode: e.target.value });
  };

  const validateForm = () => {
    const errMsg = translations?.field_required;
    const finCode = formData.finCode?.trim();
    const errors = {
      name: formData.name.trim() ? "" : errMsg,
      finCode:
        finCode.length > 0 && finCode.length !== 7
          ? translations?.fin_validation
          : "",
      address: formData.address.trim() ? "" : errMsg,
      phone: formData.phone.trim() ? "" : errMsg,
    };

    setFormErrors(errors);

    return !Object.values(errors).some((error) => error);
  };

  useEffect(() => {
    if (userData) {
      setFormData((prev) => ({
        ...prev,
        name:
          prev.name ||
          `${userData.name || ""} ${userData.surname || ""}`.trim(),
        phone: prev.phone || userData.number || "",
        address: prev.address || userData.address || "",
        finCode: prev.finCode || userData.fin || "",
      }));
    }
  }, [userData]);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!validateForm()) return;

    const deliveryData = {
      name: formData.name,
      finCode: formData.finCode,
      address: formData.address,
      countryCode: formData.countryCode,
      phone: formData.phone,
    };
    localStorage.setItem("deliveryDetails", JSON.stringify(deliveryData));

    setAddress({
      name: formData.name,
      address: formData.address,
      phone: formData.phone,
    });
    setDeliveryOption("address");
    setIsAddressModal(false);
    setIsAddressConfirmed(true);
  };

  const handleSelectBranch = (branch: any) => {
    const selected = {
      ...branch,
      full_name: `${userData?.name || ""} ${userData?.surname || ""}`,
    };
    setSelectedBranch(selected);
    setDeliveryOption("branch");
    setModalOpen(false);
    localStorage.setItem("selectedBranch", JSON.stringify(selected));
  };
  useEffect(() => {
    if (deliveryOption === "branch") {
      setIsAddressConfirmed(true);
    }
  }, [deliveryOption, setIsAddressConfirmed]);

  return (
    <div>
      <p className={style.delivery_title}>{translations?.delivery_adress}</p>

      <div className={style.delivery_form}>
        <div className={style.form_header}>
          <div className={style.delivery_options}>
            <div className={style.basket_common_cont}>
              <button
                className={style.branch_address_btn}
                onClick={() => setModalOpen(true)}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "14px" }}
                >
                  <div className={style.check_box}>
                    {deliveryOption === "branch" ? (
                      <img src={CheckBox} alt="" />
                    ) : (
                      <img src={Unchecked} alt="" />
                    )}
                  </div>
                  <div style={{ textAlign: "start" }}>
                    <p>{translations?.take_from_branch}</p>
                    <span style={{ fontSize: 14 }}>
                      {selectedBranch
                        ? selectedBranch.name
                        : translations?.choose_branch}
                    </span>
                  </div>
                </div>
                <div>
                  <img src={CaretDown} alt="" />
                </div>
              </button>
            </div>

            {!address && (
              <div className={style.basket_common_cont}>
                <button
                  onClick={() => {
                    setIsAddressModal(!isAddressModal);
                    setDeliveryOption("address");
                  }}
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
                      {deliveryOption === "address" ? (
                        <img src={CheckBox} alt="" />
                      ) : (
                        <img src={Unchecked} alt="" />
                      )}
                    </div>
                    <div style={{ textAlign: "start" }}>
                      <p>{translations?.add_address}</p>
                      <span style={{ fontSize: 14 }}>
                        {translations?.click_add_adress}
                      </span>
                    </div>
                  </div>
                  <div>
                    <img src={PlusSvg} alt="" />
                  </div>
                </button>
              </div>
            )}
            {address && (
              <div className={style.basket_common_cont}>
                <button
                  onClick={() => {
                    setDeliveryOption("address");
                    setIsAddressModal(!isAddressModal);
                  }}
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
                      {deliveryOption === "address" && (
                        <img src={CheckBox} alt="" />
                      )}
                    </div>
                    <div style={{ textAlign: "start" }}>
                      <p>{address.name}</p>
                      <span>{address.address}</span>
                    </div>
                  </div>
                  <div onClick={() => setIsAddressModal(!isAddressModal)}>
                    <img src={EditIon} alt="" />
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>

        {isAddressModal && (
          <div
            className={style.basket_common_cont}
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <div className={style.basket_form}>
              <InputComponent
                label={translations?.fullname}
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                error={formErrors.name}
              />

              <InputComponent
                label={translations?.fin}
                type="text"
                name="finCode"
                value={formData.finCode}
                onChange={handleInputChange}
                error={formErrors.finCode}
              />
            </div>
            <div className={style.basket_form}>
              <InputComponent
                label={translations?.address}
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                error={formErrors.address}
              />

              <PhoneInputComponent
                label={translations?.phone_number}
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                selectedCode={formData.countryCode}
                onCodeChange={handleCodeChange}
                error={formErrors.phone}
              />
            </div>
            <div className={style.phone_number_submit}>
              <button
                onClick={handleSubmit}
                type="submit"
                className={style.submit_button}
              >
                {translations?.confirm}
              </button>
            </div>
          </div>
        )}

        <BranchModal
          isOpen={isModalOpen}
          onClose={() => setModalOpen(false)}
          onSelectBranch={handleSelectBranch}
          selectedBranch={selectedBranch}
        />
      </div>
    </div>
  );
};

export default DeliveryDetails;
