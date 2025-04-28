import React, { useState, useEffect } from "react";
import style from "../basket/basketPage.module.scss";
import trashIcon from "../../assets/images/basket/TrashSimple.svg";
import BasketServices from "../basket/basketService/BasketService";
import { useDispatch, useSelector } from "react-redux";
import ReactLoading from "react-loading";
import {
  decrementQuantity,
  fetchBasketData,
  incrementQuantity,
  removeItem,
} from "../../redux/Slices/BasketSlice";
import { AppDispatch } from "../../redux/store";
import { RootState } from "../../redux/store";

type BasketItemsProps = {
  items: any[]; // items array type
};

const BasketItems: React.FC<BasketItemsProps> = ({ items }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { basketItems, status } = useSelector((state: RootState) => state.basket);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (basketItems.length === 0) {
      dispatch(fetchBasketData()); // Sepet verisi boşsa, API'den çek
    }
  }, [dispatch, basketItems.length]);

  const handleIncrement = async (id: number, quantity: number) => {
    try {
      await BasketServices.UpdateBasket({ product_id: id, quantity: quantity });
      dispatch(incrementQuantity(id));
    } catch (err) {
      console.error(err);
    }
  };

  // Silme işlemi
  const DeletItem = async (id: number) => {
    setLoading(true); // Loading işlemi başlasın
    try {
      await BasketServices.DeleteBasket(id); // Sepeti sil
      dispatch(fetchBasketData()); // Sepet verisini tekrar al
    } catch (err: any) {
      console.log(err, "err");
    } finally {
      setLoading(false); // Loading işlemi bitti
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

  // Eğer genel sepet verisi yükleniyorsa (loading)
  if (status === "loading" || loading) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "50vh", // Sayfa boyutuna göre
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
      {basketItems.map((item:any) => {
        return (
          <div key={item.id} className={style.basket_items}>
            <div className={style.basket_item}>
              <div className={style.img_name_cont}>
                <div className={style.img_container}>
                  <img src={item.cover_image} />
                </div>

                <div className={style.title_price_cont}>
                  <p className={style.basket_item_title}>{item.name}</p>
                  <div className={style.basket_item_price}>
                    {item.discount_price ? (
                      <>
                        <span>{item.price} azn</span>
                        <p>{item.discount_price} azn</p>
                      </>
                    ) : (
                      <p>{item.price} azn</p>
                    )}
                  </div>
                </div>
              </div>

              <div className={style.amount_trash}>
                <div className={style.product_amount_container}>
                  <button
                    disabled={loading}
                    onClick={() =>
                      handleDecrement(item.id, item.quantity - 1)
                    }
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    disabled={loading}
                    onClick={() =>
                      handleIncrement(item.id, item.quantity + 1)
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className={style.trash_btn}
                  onClick={() => DeletItem(item.id)}
                  disabled={loading} 
                >
                  <img src={trashIcon} alt="trash" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BasketItems;
