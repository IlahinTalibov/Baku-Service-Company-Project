import React from "react";
import style from "../basket/basketPage.module.scss";
import { Link } from "react-router-dom";
import CheckBox from "../../assets/images/login/checkBox.png";

interface BasketTotalPriceProps {
  isAggreementTrue: boolean;
  toggleAggreement: () => void;
}

export default function BasketTotalPrice({
  toggleAggreement,
  isAggreementTrue,
}: BasketTotalPriceProps) {
  return (
    <div className={style.basket_common_cont}>
      <h1>Ümumi</h1>

      <div className={style.price_content}>
        <hr />
        <div className={style.item_total_price}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <p className={style.product_title}>
              Buxarlı bişiricilər üçün təmizlik və qulluq dəsti
            </p>
            <div style={{ textAlign: "end", width: "100%" }}>
              <p className={style.discount_text_total}>20.48 azn</p>
              <p className={style.product_price}> 6.48 azn</p>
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

        <div className={style.discounts_container}>
          <div className={style.discount_blue_cont}>
            <p>Endirim</p>

            <p>-14.00 azn</p>
          </div>
          <div
            className={style.discount_blue_cont}
            style={{ backgroundColor: "#C0DCFD" }}
          >
            <p>Endirim kodu</p>

            <p>-14.00 azn</p>
          </div>

          <div className={style.total_price}>
            <p>Cəmi</p>

            <span>6.48 azn</span>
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
