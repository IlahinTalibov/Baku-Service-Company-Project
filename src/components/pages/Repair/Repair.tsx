import React, { useEffect, useState } from "react";
import style from "../electronic-application/ElectronicApplication.module.scss";
import SelectedServices from "../services/ServicesServices/ServicesServis";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { useAppDispatch } from "../../../hooks/hook";
import { getTranslations } from "../../../redux/Slices/dictionarySlice";
import LoadingComponent from "../../LodingComponent/LoadingComponent";
import { fetchUserData } from "../../../redux/Slices/userSlice";
import InstallForm from "../electronic-application/forms/Installation";
import RepairForm from "../electronic-application/forms/RepairForm";
interface Service {
    id: number;
    name: string;
}
export default function Repair() {
    const [activeTab, setActiveTab] = useState("repair");
    const [formValues, setFormValues] = useState({
        full_name: "",
        email: "",
        subcategory_id: undefined,
        model: "",
        service_type: "",
        note: "",
        number_prefix: "994",
        number: "",
        address: "",
        problem: "",
        category_id: 1,
        model_number: "",
        image: "",
        text: "",
        brand_id: undefined,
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
    const userData = useSelector((state: RootState) => state.user.userData);
    const translations = useSelector(
        (state: RootState) => state.translations.data
    );
    const translationsLoading = useSelector(
        (state: RootState) => state.translations.loading
    );

    const dispatch = useAppDispatch();
    useEffect(() => {
        dispatch(fetchUserData());
    }, [dispatch]);
    useEffect(() => {
        dispatch(getTranslations());
    }, [dispatch]);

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

    if (translationsLoading) {
        return <LoadingComponent bgColor="#fff" />;
    }
    return (
        <div className="container">
            <div className={style.form_container}>
                <h2>{translations.apply_services}</h2>
                <p>{translations.apply_services_info}</p>

                <div className={style.tabs}>
                    <button
                        className={`${style.tab_button} ${activeTab === "repair" ? style.active : ""
                            }`}
                        onClick={() => setActiveTab("repair")}
                    >
                        {translations.repair_install}
                    </button>

                    {/* //////// */}

                    {/* <button
                    className={`${style.tab_button} ${activeTab === "installation" ? style.active : ""
                        }`}
                    onClick={() => setActiveTab("installation")}
                >
                    {translations.install}
                </button>

                <button
                    className={`${style.tab_button} ${activeTab === "accessory" ? style.active : ""
                        }`}
                    onClick={() => setActiveTab("accessory")}
                >
                    {translations.order_buy_accessory}
                </button>
                <button
                    className={`${style.tab_button} ${activeTab === "complaint" ? style.active : ""
                        }`}
                    onClick={() => setActiveTab("complaint")}
                >
                    {translations.suggest_complaint}
                </button> */}
                </div>
                <div className={style.form}>
                    {activeTab === "repair" && (
                        <RepairForm
                            handleInputChange={handleInputChange}
                            handleSelectChange={handleSelectChange}
                            formValues={formValues}
                            userData={userData}
                        />
                    )}
                    {activeTab === "installation" && (
                        <InstallForm
                            handleInputChange={handleInputChange}
                            handleSelectChange={handleSelectChange}
                            formValues={formValues}
                            userData={userData}
                        />
                    )}

                    {/* {activeTab === "accessory" && (
          <AccessoryOrderForm
            handleInputChange={handleInputChange}
            handleSelectChange={handleSelectChange}
            formValues={formValues}
            userData={userData}
          />
        )} */}

                    {/* {activeTab === "complaint" && (
          <OfferComplaintForm
            handleInputChange={handleInputChange}
            handleSelectChange={handleSelectChange}
            formValues={formValues}
            userData={userData}
          />
        )} */}
                </div>
            </div>
        </div>
    );
}
