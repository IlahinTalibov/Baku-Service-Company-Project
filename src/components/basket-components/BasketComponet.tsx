import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { fetchBasketData } from '../../redux/Slices/BasketSlice';
import { AppDispatch, RootState } from '../../redux/store';
import style from "../basket/basketPage.module.scss";
import DeliveryDetails from "./DeliveryDetails";
import BasketItems from "./BasketItems";
import BasketTotalPrice from "./BasketTotalPrice";
import BasketServices from "../basket/basketService/BasketService";
import ReactLoading from "react-loading";

export default function BasketComponet() {
  const [isAggreementTrue, setIsAggreementTrue] = useState<boolean>(false);
  const dispatch = useDispatch<AppDispatch>();
  const { basketItems, status, error } = useSelector((state: RootState) => state.basket);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchBasket = async () => {
      setLoading(true);
      try {
        await dispatch(fetchBasketData());
      } catch (error) {
        console.error("Səbət məlumatları alınmadı:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBasket();
  }, [dispatch]);

  const toggleAggreement = () => {
    setIsAggreementTrue(!isAggreementTrue);
  };

  if (loading) {
    return (
      // <div className={style.loading_container}>
          <div className={style.loading_container}>
        <ReactLoading
          type={"spin"}
          color={"#4B3DE3"}
          height={"50px"}
          width={"50px"}
          
        />
      </div>
      // </div>
    );
  }

  return (
    <div className={style.basket_section}>
      <div className={style.container}>
        <p className={style.title}>Səbət</p>

        <div className={style.content}>
          <div className={style.basket_left_container}>
            {basketItems.length === 0 ? (
              <p className={style.empty_basket_message}>Səbətinizdə heç bir məhsul yoxdur</p>
            ) : (
              <>
                <BasketItems items={basketItems} />
                <DeliveryDetails />
              </>
            )}
          </div>

          <div className={style.basket_right_container}>
            <div className={style.basket_common_cont}>
              <p className={style.discount_text}>Endirim kodu</p>

              <div className={style.discount_cont}>
                <input placeholder="endirim kodu" />
                <button className={style.submit_btn}>
                  <span>Təsdiq et</span>
                </button>
              </div>

              <p style={{ color: "#4B3DE3" }}>Tətbiq et 20% endirim qazan!</p>
            </div>

            <BasketTotalPrice
              toggleAggreement={toggleAggreement}
              isAggreementTrue={isAggreementTrue}
              basketItems={basketItems}
            />
          </div>
        </div>
      </div>
    </div>
  );
}