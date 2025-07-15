import React, { useEffect, useState } from "react";
import style from "../basket/basketPage.module.scss";
import { Link, useNavigate } from "react-router-dom";
import CheckBox from "../../assets/images/login/checkBox.png";
import BasketServices from "../basket/basketService/BasketService";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";

interface BasketTotalPriceProps {
  discountCode: string;
  isAggreementTrue: boolean;
  toggleAggreement: () => void;
  basketItems: any[];
  deliveryOption: "branch" | "address" | null;
  selectedBranch: any;
  addressDetails: any;
  setDeliveryOptionErrorMessage: (value: string) => void;
  isAddressConfirmed: boolean;
}

export default function BasketTotalPrice({
  discountCode,
  toggleAggreement,
  isAggreementTrue,
  basketItems,
  deliveryOption,
  selectedBranch,
  addressDetails,
  setDeliveryOptionErrorMessage,
  isAddressConfirmed,
}: BasketTotalPriceProps) {
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalDiscount, setTotalDiscount] = useState(0);
  const [discountedPrice, setDiscountedPrice] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  useEffect(() => {
    const TotalItem = async () => {
      try {
        const res = await BasketServices.TotalBasket();
        setTotalPrice(res.total_price);
        setTotalDiscount(res.total_discount_price);
        setDiscountedPrice(res.discounted_price);
      } catch (err: any) {
        console.log(err, "err");
      }
    };
    TotalItem();
  }, [basketItems]);
  const navigate = useNavigate();
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );

  const handleCompleteOrder = () => {
    if (!isAggreementTrue) {
      setErrorMessage(translations?.accept_all_rules);
      return;
    }
    if (!deliveryOption) {
      setDeliveryOptionErrorMessage(translations?.choose_address);
      return;
    }

    if (!isAddressConfirmed) {
      setDeliveryOptionErrorMessage(translations?.address_confrimed);
      return;
    }

    const selectedBracnh = JSON.parse(
      localStorage.getItem("selectedBranch") || "{}"
    );

    const products = basketItems.map((item) => ({
      product_id: item.id,
      quantity: item.quantity,
      price: item.price,
    }));

    const deliveryDetails = JSON.parse(
      localStorage.getItem("deliveryDetails") || "{}"
    );

    const orderData = {
      full_name: deliveryDetails.name || selectedBracnh.full_name,
      fin_code: deliveryDetails.finCode || "",
      number_prefix: deliveryDetails.countryCode || "+994",
      number: deliveryDetails.phone || "",
      address: deliveryDetails.address || "",
      filial_id: deliveryOption === "branch" ? selectedBranch.id : null,
      products: products,
      isAggreementTrue: isAggreementTrue,
    };

    if (isAggreementTrue || deliveryOption) {
      navigate("/completeOrder", { state: orderData });
    }
  };

  useEffect(() => {
    if (isAddressConfirmed) {
      setDeliveryOptionErrorMessage("");
      return;
    }
  }, [isAddressConfirmed, setDeliveryOptionErrorMessage]);

  return (
    <div className={style.basket_common_cont}>
      <h1>{translations.all_data}</h1>

      <div className={style.price_content}>
        <hr />
        <div className={style.discounts_container}>
          {totalDiscount > 0 && (
            <div className={style.discount_blue_cont}>
              <p>{translations.discount}</p>
              <p>-{discountedPrice} azn</p>
            </div>
          )}
          {discountCode && (
            <div
              className={style.discount_blue_cont}
              style={{ backgroundColor: "#C0DCFD" }}
            >
              <p>{translations.discount_code}</p>
              <span>{discountCode} azn</span>
            </div>
          )}
          {discountedPrice !== 0 && (
            <div
              className={style.discount_blue_cont}
              style={{ backgroundColor: "#e0f4ff" }}
            >
              <p>{translations.sum_data}</p>
              <span>{totalPrice} azn</span>
            </div>
          )}
          <div
            className={style.total_cont}
            style={{ backgroundColor: "#aee9b1" }}
          >
            <p>
              {discountedPrice !== 0
                ? translations?.final_price
                : translations?.sum_data}
            </p>
            <span>{totalDiscount === 0 ? totalPrice : totalDiscount} azn</span>
          </div>
        </div>

        <div className={style.agreement_complete_btn}>
          <div className={style.check_box_container}>
            <div className={style.check_box}>
              <span className={style.check_box_img} onClick={toggleAggreement}>
                {isAggreementTrue && <img src={CheckBox} alt="CheckBox" />}
              </span>
            </div>
            <p onClick={toggleAggreement} className={style.check_box_text}>
              {translations.accept_delivery_rules_part1}{" "}
              <Link to={"/warrantyTerms"}>{translations.terms_}</Link>{" "}
              {translations.and}{" "}
              <Link to={"/warrantyTerms"}>{translations.instructions_}</Link>{" "}
              {translations.accept_delivery_rules_part2}
            </p>
          </div>
          <p className={style.err_message} style={{ marginTop: "-10px" }}>
            {errorMessage}
          </p>

          <button
            disabled={!isAggreementTrue}
            className={style.complete_order_btn}
            onClick={handleCompleteOrder}
          >
            <span>{translations.complete_order}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
