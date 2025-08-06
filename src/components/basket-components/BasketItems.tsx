import React, { useEffect, useState } from "react";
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
  items: any[];
};

const BasketItems: React.FC<BasketItemsProps> = ({ items }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { status } = useSelector((state: RootState) => state.basket);
  const [loadingStates, setLoadingStates] = useState<{
    [key: number]: boolean;
  }>({});
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage?.code
  );
  const handleIncrement = async (id: number, quantity: number) => {
    setLoadingStates((prev) => ({ ...prev, [id]: true }));
    try {
      await BasketServices.UpdateBasket({
        product_id: id,
        quantity: quantity + 1,
      });
      dispatch(incrementQuantity(id));
      await dispatch(fetchBasketData()); // Yenilə
    } catch (err) {
      console.error("Məhsul artırılarkən xəta:", err);
    } finally {
      setLoadingStates((prev) => ({ ...prev, [id]: false }));
    }
  };

  const DeletItem = async (id: number) => {
    setLoadingStates((prev) => ({ ...prev, [id]: true }));
    try {
      await BasketServices.DeleteBasket(id);
      dispatch(removeItem(id));
      await dispatch(fetchBasketData()); // Yenilə
    } catch (err: any) {
      console.error("Məhsul silinərkən xəta:", err);
    } finally {
      setLoadingStates((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleDecrement = async (id: number, quantity: number) => {
    setLoadingStates((prev) => ({ ...prev, [id]: true }));
    try {
      if (quantity > 1) {
        await BasketServices.UpdateBasket({
          product_id: id,
          quantity: quantity - 1,
        });
        dispatch(decrementQuantity(id));
        await dispatch(fetchBasketData()); // Yenilə
      } else {
        await DeletItem(id);
      }
    } catch (err) {
      console.error("Məhsul azaldılarkən xəta:", err);
    } finally {
      setLoadingStates((prev) => ({ ...prev, [id]: false }));
    }
  };

  // if (status === "loading") {
  //   return (
  //     <div className={style.loading_container}>
  //       <ReactLoading
  //         type={"spin"}
  //         color={"#4B3DE3"}
  //         height={"50px"}
  //         width={"50px"}
  //       />
  //     </div>
  //   );
  // }

  useEffect(() => {
    dispatch(fetchBasketData());
  }, [selectedLanguage]);

  return (
    <div className={style.container_basket}>
      {items.map((item: any) => {
        const isLoading = loadingStates[item.id] || false;

        return (
          <div key={item.id} className={style.basket_items}>
            <div className={style.basket_item}>
              <div className={style.img_name_cont}>
                <div className={style.img_container}>
                  <img src={item.cover_image} alt={item.name} />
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
                    disabled={isLoading}
                    onClick={() => handleDecrement(item.id, item.quantity)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    disabled={isLoading}
                    onClick={() => handleIncrement(item.id, item.quantity)}
                  >
                    +
                  </button>
                </div>

                <button
                  className={style.trash_btn}
                  onClick={() => DeletItem(item.id)}
                  disabled={isLoading}
                >
                  <img src={trashIcon} alt="sil" />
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
