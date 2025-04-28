import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { fetchBasketData } from '../../redux/Slices/BasketSlice';
import { AppDispatch, RootState } from '../../redux/store';
import style from "../basket/basketPage.module.scss";
import DeliveryDetails from "./DeliveryDetails";
import BasketItems from "./BasketItems";
import BasketTotalPrice from "./BasketTotalPrice";
import BasketServices from "../basket/basketService/BasketService";

export default function BasketComponet() {
  const [isAggreementTrue, setIsAggreementTrue] = useState<boolean>(false);
  const dispatch = useDispatch<AppDispatch>();
  const { basketItems, status, error } = useSelector((state: RootState) => state.basket);
  const [basketProducts, setbasketProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await BasketServices.AllBasket();
        console.log("basketAllData data:", data.data);
        setbasketProducts(data.data);
      } catch (error) {
        console.error("Məlumat alınmadı:", error);
      }
    };

    fetchData();
  }, []); 

  const toggleAggreement = () => {
    setIsAggreementTrue(!isAggreementTrue);
  };

  return (
    <div className={style.basket_section}>
      <div className={style.container}>
        <p className={style.title}>Səbət</p>

        <div className={style.content}>
          <div className={style.basket_left_container}>
            {basketProducts.length === 0 ? (
              <p className={style.empty_basket_message}>Səbətinizdə heç bir məhsul yoxdur</p>
            ) : (
              <>
                <BasketItems items={basketProducts} />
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
              basketItems={basketProducts}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
