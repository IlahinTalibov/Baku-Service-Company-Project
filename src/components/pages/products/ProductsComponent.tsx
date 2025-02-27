import React, { useState } from "react";
import style from "../products/products.module.scss";
import ProductsFilter from "./ProductsFilter";
import ProductsItemList from "./ProductsItemList";
import selectedList from "../../../assets/images/pages/products/listselected.svg";
import unselectedList from "../../../assets/images/pages/products/listunselected.svg";
import selectedTwoItem from "../../../assets/images/pages/products/twoitemselected.svg";
import unselectedTwoItem from "../../../assets/images/pages/products/twoitemunselected.svg";
import HomeProductCard from "../../product-card-home/HomeProductCard";
import HomeHeroCardImage from "../../../assets/images/pages/home/hero-section/homeheroCard.jpeg";

const tabs = ["Popular", "Endirimli", "Ucuzdan bahaya", "Bahadan ucuza"];

const productData = [
  {
    id: 1,
    image: HomeHeroCardImage,
    title: "Apple Airpods pro 2 new generation",
    price: "6.48 azn",
    oldPrice: "16.48 azn",
    discount: "-50%",
    buttonText: "Səbətə əlavə et",
  },
  {
    id: 2,
    image: HomeHeroCardImage,
    title: "Samsung Galaxy Buds Pro",
    price: "8.99 azn",
    oldPrice: "18.99 azn",
    discount: "-53%",
    buttonText: "Səbətə əlavə et",
  },
  {
    id: 3,
    image: HomeHeroCardImage,
    title: "Sony WH-1000XM4",
    price: "12.48 azn",
    oldPrice: "22.48 azn",
    discount: "-45%",
    buttonText: "Səbətə əlavə et",
  },
  {
    id: 4,
    image: HomeHeroCardImage,
    title: "Bose QuietComfort 35 II",
    price: "10.99 azn",
    oldPrice: "20.99 azn",
    discount: "-47%",
    buttonText: "Səbətə əlavə et",
  },
  {
    id: 5,
    image: HomeHeroCardImage,
    title: "JBL Flip 5 Bluetooth Speaker",
    price: "5.48 azn",
    oldPrice: "15.48 azn",
    discount: "-60%",
    buttonText: "Səbətə əlavə et",
  },
  {
    id: 6,
    image: HomeHeroCardImage,
    title: "Beats by Dre Studio3 Wireless",
    price: "15.99 azn",
    oldPrice: "25.99 azn",
    discount: "-38%",
    buttonText: "Səbətə əlavə et",
  },
  {
    id: 7,
    image: HomeHeroCardImage,
    title: "Beats by Dre Studio3 Wireless",
    price: "15.99 azn",
    oldPrice: "25.99 azn",
    discount: "-38%",
    buttonText: "Səbətə əlavə et",
  },
  {
    id: 8,
    image: HomeHeroCardImage,
    title: "Beats by Dre Studio3 Wireless",
    price: "15.99 azn",
    oldPrice: "25.99 azn",
    discount: "-38%",
    buttonText: "Səbətə əlavə et",
  },
];

export default function ProductsComponent() {
  const [activeTab, setActiveTab] = useState("Popular");
  const [tags, setTags] = useState(["Göy", "Göy", "Göy", "Göy"]);
  const [columns, setColumns] = useState<number>(2);

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  const removeTag = (indexToRemove: number) => {
    setTags(tags.filter((_, index) => index !== indexToRemove));
  };

  const renderCard = (item: any) => (
    <HomeProductCard
      key={item.id}
      image={item.image}
      title={item.title}
      price={item.price}
      oldPrice={item.oldPrice}
      discount={item.discount}
      buttonText={item.buttonText}
      onButtonClick={() => {}}
      customStyle={{ display: "block", width: "100%" }}
      discountPosition={columns == 3 ? "top" : "bottom"}
    />
  );

  return (
    <div>
      <div className={style.products_page_header}>
        <p className={style.title}>TV, audio-video, foto</p>

        <div className={style.tabs_icons}>
          <div className={style.tab_buttons}>
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabClick(tab)}
                className={`${style.tab_button} ${
                  activeTab === tab ? style.tab_button_active : ""
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className={style.header_icons}>
            <button onClick={() => setColumns(2)}>
              <img src={columns == 2 ? selectedTwoItem : unselectedTwoItem} />
            </button>
            <button onClick={() => setColumns(3)}>
              <img src={columns == 3 ? selectedList : unselectedList} />
            </button>
          </div>
        </div>
      </div>

      <div className={style.tags_container}>
        {tags.map((tag, index) => (
          <div className={style.tag} key={index}>
            <span>{tag}</span>
            <button className="close-button" onClick={() => removeTag(index)}>
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className={style.filter_products}>
        <ProductsFilter />

        <ProductsItemList
          data={productData}
          renderCard={renderCard}
          columns={columns}
        />
      </div>
    </div>
  );
}
