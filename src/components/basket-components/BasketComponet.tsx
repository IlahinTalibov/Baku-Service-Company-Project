import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBasketData } from "../../redux/Slices/BasketSlice";
import { AppDispatch, RootState } from "../../redux/store";
import style from "../basket/basketPage.module.scss";
import DeliveryDetails from "./DeliveryDetails";
import BasketItems from "./BasketItems";
import BasketTotalPrice from "./BasketTotalPrice";
import ReactLoading from "react-loading";
import EmptyData from "../emptyData/emptyData";

export default function BasketComponet() {
  const [isAggreementTrue, setIsAggreementTrue] = useState<boolean>(false);
  const dispatch = useDispatch<AppDispatch>();
  const { basketItems } = useSelector((state: RootState) => state.basket);
  const [loading, setLoading] = useState<boolean>(false);
  const [discountCode, setDiscountCode] = useState("");
  const [deliveryOption, setDeliveryOption] = useState<
    "branch" | "address" | null
  >(null);
  const [selectedBranch, setSelectedBranch] = useState<any>(null);
  const [addressDetails, setAddressDetails] = useState<any>(null);
  const [isAddressConfirmed, setIsAddressConfirmed] = useState(false);

  const [deliveryOptionErrorMessage, setDeliveryOptionErrorMessage] =
    useState("");
  useEffect(() => {
    const fetchBasket = async () => {
      setLoading(true);
      try {
        await dispatch(fetchBasketData());
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };

    fetchBasket();
  }, [dispatch]);
 const translations = useSelector(
    (state: RootState) => state.translations.data
  );
  const toggleAggreement = () => {
    setIsAggreementTrue(!isAggreementTrue);
  };

  if (loading) {
    return (
      <div className={style.loading_container}>
        <ReactLoading
          type={"spin"}
          color={"#4B3DE3"}
          height={"50px"}
          width={"50px"}
        />
      </div>
    );
  }
  return (
    <div className={style.basket_section}>
      {basketItems?.length === 0 ? (
        <EmptyData title={translations.no_basket_data} />
      ) : (
        <div className={style.container}>
          <p className={style.title}>{translations.basket}</p>

          <div className={style.content}>
            <div className={style.basket_left_container}>
              <BasketItems items={basketItems} />
              <DeliveryDetails
                deliveryOption={deliveryOption}
                setDeliveryOption={setDeliveryOption}
                selectedBranch={selectedBranch}
                setSelectedBranch={setSelectedBranch}
                addressDetails={addressDetails}
                setAddressDetails={setAddressDetails}
                setIsAddressConfirmed={setIsAddressConfirmed}
              />
              <p className={style.err_message}>{deliveryOptionErrorMessage}</p>
            </div>

            <div className={style.basket_right_container}>
              <div className={style.basket_common_cont}>
                <p className={style.discount_text}>
                  {translations.discount_code}
                </p>

                <div className={style.discount_cont}>
                  <input
                    placeholder={translations.discount_code}
                    onChange={(e) => setDiscountCode(e.target.value)}
                  />
                  <button className={style.submit_btn}>
                    <span>{translations.confrim}</span>
                  </button>
                </div>
                <p style={{ color: "#4B3DE3" }}>Tətbiq et 20% endirim qazan!</p>
              </div>
              <BasketTotalPrice
                discountCode={discountCode}
                toggleAggreement={toggleAggreement}
                isAggreementTrue={isAggreementTrue}
                basketItems={basketItems}
                deliveryOption={deliveryOption}
                selectedBranch={selectedBranch}
                addressDetails={addressDetails}
                setDeliveryOptionErrorMessage={setDeliveryOptionErrorMessage}
                isAddressConfirmed={isAddressConfirmed}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
