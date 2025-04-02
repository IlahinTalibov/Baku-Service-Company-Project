import React, { useState } from "react";
import style from "../basket/basketPage.module.scss";
import image from "../../assets/images/product-detail/productImg.png";
import trashIcon from "../../assets/images/basket/TrashSimple.svg";
import BasketServices from "../basket/basketService/BasketService";
import { useDispatch } from "react-redux";
import ReactLoading from "react-loading";
import {
  decrementQuantity,
  fetchBasketData,
  incrementQuantity,
  removeItem,
} from "../../redux/Slices/BasketSlice";
import { AppDispatch } from "../../redux/store";

type BasketItemsProps = {
  items: any[];
};

const BasketItems: React.FC<BasketItemsProps> = ({ items }) => {
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch<AppDispatch>();

  const handleIncrement = async (id: number, quantity: number) => {
    try {
      await BasketServices.UpdateBasket({ product_id: id, quantity: quantity });
      dispatch(incrementQuantity(id));
    } catch (err) {
      console.error(err);
    }
  };

  const DeletItem = async (id: number) => {
    setLoading(true);
    try {
      const res = await BasketServices.DeleteBasket(id);
      dispatch(fetchBasketData());
    } catch (err: any) {
      console.log(err, "err");
    } finally {
      setLoading(false)
    }
  };

  const handleDecrement = async (id: number, quantity: number) => {
    try {
      if (quantity > 1) {
        await BasketServices.UpdateBasket({
          product_id: id,
          quantity: quantity,
        });
        dispatch(decrementQuantity(id));
      } else {
        dispatch(removeItem(id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemove = (id: number) => {
    dispatch(removeItem(id));
  };
  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ReactLoading
          type={"spin"}
          color={"#3983f0"}
          height={"10%"}
          width={"10%"}
        />
      </div>
    );
  }
  return (
    <div className={style.container_basket}>
      {items.map((item) => (
        <div key={item.id} className={style.basket_items}>
          <div className={style.basket_item}>
            <div className={style.img_name_cont}>
              <div className={style.img_container}>
                <img src={item.product?.cover_image} />
              </div>

              <div className={style.title_price_cont}>
                <p className={style.basket_item_title}>{item.product?.name}</p>
                <div className={style.basket_item_price}>
                  {item.product.discount_price ? (
                    <>
                      <span>{item.product.price} azn</span>
                      <p>{item.product.discount_price} azn</p>
                    </>
                  ) : (
                    <p>{item.product.price} azn</p>
                  )}
                </div>
              </div>
            </div>

            <div className={style.amount_trash}>
              <div className={style.product_amount_container}>
                <button
                  disabled={loading}
                  onClick={() =>
                    handleDecrement(item.product_id, item.quantity - 1)
                  }
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  disabled={loading}
                  onClick={() =>
                    handleIncrement(item.product_id, item.quantity + 1)
                  }
                >
                  +
                </button>
              </div>

              <button
                className={style.trash_btn}
                onClick={() => DeletItem(item.product_id)}
              >
                <img src={trashIcon} alt="trash" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BasketItems;
