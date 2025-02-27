import React from "react";
import style from "../basket/basketPage.module.scss";
import image from "../../assets/images/product-detail/productImg.png";
import trashIcon from "../../assets/images/basket/TrashSimple.svg";

export default function BasketItems() {
  return (
    <div className={style.basket_items}>
      <div className={style.basket_item}>
        <div className={style.img_container}>
          <img src={image} alt=""/>
        </div>

        <div>
          <p className={style.basket_item_title}>
            Buxarlı bişiricilər üçün təmizlik və qulluq dəsti
          </p>

          <div className={style.basket_item_price}>
            <span>20.48 azn</span>
            <p>6.48 azn</p>
          </div>
        </div>

        <div className={style.amount_trash}>
          <div className={style.product_amount_container}>
            <button>-</button>
            <span>1</span>
            <button>+</button>
          </div>

          <button className={style.trash_btn}>
            <img src={trashIcon} alt="trash" />
          </button>
        </div>
      </div>
    </div>
  );
}
