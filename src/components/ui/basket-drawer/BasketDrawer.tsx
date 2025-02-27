import React from "react";
import styles from "./BasketDrawer.module.scss";
import itemImage from "../../../assets/images/basket/Frame.png";
import heartIcon from "../../../assets/images/product-section/icon/heart.svg";
import trushIcon from "../../../assets/images/basket/TrashSimple.svg";
import { useNavigate } from "react-router-dom";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface BasketDrawerProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const cartItems: CartItem[] = [
  {
    id: 1,
    name: "Buxarlı bişiricilər üçün təmizlik və qulluq dəsti",
    price: 6.48,
    quantity: 1,
    image: itemImage,
  },
  {
    id: 2,
    name: "Buxarlı bişiricilər üçün təmizlik və qulluq dəsti",
    price: 6.48,
    quantity: 1,
    image: itemImage,
  },
  {
    id: 3,
    name: "Buxarlı bişiricilər üçün təmizlik və qulluq dəsti",
    price: 6.48,
    quantity: 1,
    image: itemImage,
  },
  {
    id: 4,
    name: "Buxarlı bişiricilər üçün təmizlik və qulluq dəsti",
    price: 6.48,
    quantity: 1,
    image: itemImage,
  },
  {
    id: 5,
    name: "Buxarlı bişiricilər üçün təmizlik və qulluq dəsti",
    price: 6.48,
    quantity: 1,
    image: itemImage,
  },
];

export default function BasketDrawer({ isOpen, setIsOpen }: BasketDrawerProps) {
  const navigate = useNavigate();

  const handleNavigateToBasket = () => {
    navigate("/basket");
    setIsOpen(false);
  };

  const totalDiscount = -14.0;
  const totalPrice =
    cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) +
    totalDiscount;

  return (
    <div className={styles.overlay} onClick={() => setIsOpen(false)}>
      <div className={styles.cart_drawer} onClick={(e) => e.stopPropagation()}>
        <h2>Səbət</h2>
        <div className={styles.cart_items}>
          {cartItems.map((item) => (
            <div key={item.id} className={styles.cart_item}>
              <img
                src={item.image}
                alt={item.name}
                className={styles.cart_item_image}
              />

              <div className={styles.cart_item_details}>
                <div className={styles.cart_name_price}>
                  <p className={styles.title}>{item.name}</p>

                  <div>
                    <p className={styles.prev_price}>
                      <span>20.48</span> azn
                    </p>
                    <p className={styles.current_price}>
                      {item.price.toFixed(2)} azn
                    </p>
                  </div>
                </div>

                <div className={styles.amount_buttons}>
                  <p>{item.quantity} ədəd</p>

                  <div className={styles.buttons_container}>
                    <button>
                      <img src={heartIcon} alt="heart"/>
                    </button>

                    <button>
                      <img src={trushIcon} alt="trash"/>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cart_summary}>
          <div className={styles.discount}>
            <span>Endirim: </span>
            <p>{totalDiscount.toFixed(2)} AZN</p>
          </div>

          <div>
            <span>Cəmi:</span>

            <p>{totalPrice.toFixed(2)} AZN</p>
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
