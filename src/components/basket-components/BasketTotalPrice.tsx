import React, { useEffect, useState } from "react";
import style from "../basket/basketPage.module.scss";
import { Link } from "react-router-dom";
import CheckBox from "../../assets/images/login/checkBox.png";
import BasketServices from "../basket/basketService/BasketService";

interface BasketTotalPriceProps {
  isAggreementTrue: boolean;
  toggleAggreement: () => void;
  basketItems: any[]; // basketItems prop olarak alınıyor
}

export default function BasketTotalPrice({
  toggleAggreement,
  isAggreementTrue,
  basketItems,
}: BasketTotalPriceProps) {
  // const [updatedItems, setUpdatedItems] = useState(basketItems);
  // useEffect(() => {
  //   setUpdatedItems(basketItems);
  // }, [basketItems]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalDiscount, setTotalDiscount] = useState(0);
  const [discountedPrice, setDiscountedPrice] = useState(0);
  useEffect(() => {
    const TotalItem = async () => {
      try {
        const res = await BasketServices.TotalBasket();
        console.log("res", res)
        setTotalPrice(res.total_price);
        setTotalDiscount(res.total_discount_price); // The discount value
        setDiscountedPrice(res.discounted_price);
      } catch (err: any) {
        console.log(err, "err");
      }
    };
    TotalItem();
  }, [basketItems]);
  return (
    <div className={style.basket_common_cont}>
      <h1>Ümumi</h1>

      <div className={style.price_content}>
        <hr />
        {/* {basketItems.map((Item, index) => {
          return (
            <div className={style.item_total_price} key={index}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <p className={style.product_title}>{Item.name}</p>
                <div style={{ textAlign: "end", width: "100%" }}>
                  <p className={style.discount_text_total}>
                    {Item.discount_price ? `${Item.discount_price} azn` : ""}
                  </p>
                  <p className={style.product_price}>{Item.price} azn</p>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  textAlign: "end",
                }}
              >
                <p className={style.product_title}>Çatdırlma</p>
                <span className={style.product_price}>5.00 azn</span>
              </div>
            </div>
          );
        })} */}




        <div className={style.discounts_container}>
        {totalDiscount > 0 && (
          < >
            <div className={style.discount_blue_cont}>
              <p>Endirim</p>
              <p>-{discountedPrice} azn</p> {/* Display the total discount */}
            </div>

            {/* Render Discount Code Section if applicable */}
            <div
              className={style.discount_blue_cont}
              style={{ backgroundColor: "#C0DCFD" }}
            >
              <p>Endirim kodu</p>
              {/* <p>-{discountedPrice} azn</p> Display discount code */}
            </div>
          </>
        )}
          <div className={style.total_price}>
            <p>Əvvəlki</p>
            <span>{totalPrice} azn</span>
          </div>
          <div className={style.total_price}>
            <p>Cəmi</p>
            <span>{totalDiscount} azn</span>
          </div>

        </div>

        <div className={style.agreement_complete_btn}>
          <div className={style.check_box_container}>
            <div className={style.check_box}>
              <span className={style.check_box_img} onClick={toggleAggreement}>
                {isAggreementTrue && <img src={CheckBox} alt="CheckBox" />}
              </span>
            </div>
            <p className={style.check_box_text}>
              Öncədən bildirilən çatdırlma <span>qaydaları</span> və{" "}
              <span>təlimatarı</span> oxudum və razıyam
            </p>
          </div>

          <Link to={"/completeOrder"} className={style.complete_order_btn}>
            <span>Sifarişi tamamla</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
