import React, { useEffect, useState } from "react";
import styles from "./BasketDrawer.module.scss";
import itemImage from "../../../assets/images/basket/Frame.png";
import heartIcon from "../../../assets/images/product-section/icon/heart.svg";
import trushIcon from "../../../assets/images/basket/TrashSimple.svg";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import { fetchBasketData } from "../../../redux/Slices/BasketSlice";
import BasketServices from "../../basket/basketService/BasketService";
import ReactLoading from "react-loading";

interface BasketDrawerProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function BasketDrawer({
  isOpen,
  setIsOpen,
}: BasketDrawerProps): JSX.Element {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const [totalPrice, setTotalPrice] = useState([]);
  const { basketItems, status } = useSelector(
    (state: RootState) => state.basket
  );


  // console.log("basketItems",basketItems)

  const handleNavigateToBasket = () => {
    navigate("/basket");
    setIsOpen(false);
  };

  // Sepetten öğe silme işlemi
  const DeletItem = async (id: number) => {
    setLoading(true);
    try {
      await BasketServices.DeleteBasket(id);
      // Sepeti güncelle
      dispatch(fetchBasketData());
    } catch (err: any) {
      // console.log(err, "err");
    } finally {
      setLoading(false);
    }
  };

  // Sepeti temizleme işlemi
  const ClearItem = async () => {
    setLoading(true);
    try {
      await BasketServices.ClearBasket();
      dispatch(fetchBasketData()); // Sepeti güncelle
    } catch (err: any) {
      // console.log(err, "err");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const TotalItem = async () => {
      setLoading(true);
      try {
        const res = await BasketServices.TotalBasket();
        setTotalPrice(res.total_price);
        console.log("draver", res.total_price)
      } catch (err: any) {
        console.log(err, "err");
      } finally {
        setLoading(false);
      }
    };
    TotalItem();
  }, [basketItems]);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchBasketData());
    }
  }, [status, dispatch]);

  return (
    <div className={styles.overlay} onClick={() => setIsOpen(false)}>
      <div className={styles.cart_drawer} onClick={(e) => e.stopPropagation()}>
        <h2>Səbət</h2>
        <div className={styles.cart_items}>
          <button className={styles.clearItems} onClick={() => ClearItem()}>
            <img src={trushIcon} alt="Remove from Cart" />
            <p className={styles.clearText}>Hamsnı sil</p>
          </button>
          {loading ? (
            <div style={{
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <ReactLoading type={"spin"} color={"#3983f0"} height={40} width={40} />
            </div>
          ) : basketItems.length === 0 ? (
            <div className={styles.empty_cart}>
              <p>Səbətiniz boşdur</p>
              <button
                className={styles.continue_shopping}
                onClick={() => setIsOpen(false)}
              >
                {/* Alış-verişə davam edin */}
              </button>
            </div>
          ) : (
            basketItems.map((item) => {
              // if (!item.product) {
              //   console.log("Product sahəsi mövcud deyil:", item);
              //   return null; // Eğer product veya gerekli alanlar eksikse, render etmiyoruz
              // }

              return (
                <div key={item.id} className={styles.cart_item}>
                  <img
                    src={item.cover_image}
                    alt={item.name}
                    className={styles.cart_item_image}
                  />
                  <div className={styles.cart_item_details}>
                    <div className={styles.cart_name_price}>
                      <p className={styles.title}>{item.name}</p>
                      <div>
                        {item.discount_price ? (
                          <>
                            <p className={styles.prev_price}>
                              <span>{item.price}</span> azn
                            </p>
                            <p className={styles.current_price}>
                              {item.discount_price} azn
                            </p>
                          </>
                        ) : (
                          <p className={styles.current_price}>
                            {item.price} azn
                          </p>
                        )}
                      </div>
                    </div>
                    <div className={styles.amount_buttons}>
                      <p>{item.quantity} ədəd</p>
                      <div className={styles.buttons_container}>
                        <button>
                          <img src={heartIcon} alt="Add to Wishlist" />
                        </button>
                        <button onClick={() => DeletItem(item.id)}>
                          <img src={trushIcon} alt="Remove from Cart" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className={styles.cart_summary}>

          <div className={styles.discount}>
            <span>Endirim: </span>
            {
              basketItems.map((item, index) => {

                return (
                  <p>{item.discount_price}</p>
                )
              })
            }
          </div>
          <div>
            <span>Cəmi:</span>
            <p>{totalPrice} AZN</p>
          </div>
        </div>

        <button className={styles.order_button}>Sifarişi et</button>
        <button
          onClick={handleNavigateToBasket}
          className={styles.view_cart_button}
        >
          Səbəti görüntülə
        </button>
      </div>
    </div>
  );
}
