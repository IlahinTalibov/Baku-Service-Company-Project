import React, { useEffect, useState } from "react";
import HomeProductCard from "../../product-card-home/HomeProductCard";
import HomeHeroCardImage from "../../../assets/images/pages/home/hero-section/homeheroCard.jpeg";
import arrow_right from "../../../assets/images/order-history/arrowRight.svg";
import style from "./products.module.scss";

export default function ProductsItemList({
  columns,
  data,
  renderCard,
}: {
  columns: number;
  data: any;
  renderCard: (item: any) => JSX.Element;
}) {
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  const lastItemIndex = currentPage * itemsPerPage;
  const firstItemIndex = lastItemIndex - itemsPerPage;
  const currentItems = data.slice(firstItemIndex, lastItemIndex);

  const handleButtonClick = (productId: number) => {
    console.log(`Product ${productId} added to basket`);
  };

  const totalPages = Math.ceil(data.length / itemsPerPage);

  const changePage = (pageNumber: number) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const [columnWidth, setColumnWidth] = useState(
    `calc(${100 / columns}% - 20px)`
  );

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 993) {
        setColumnWidth("calc(50% - 20px)");
      } else {
        setColumnWidth(`calc(${100 / columns}% - 20px)`);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [columns]);

  return (
    <div style={{ width: "100%" }}>
      <div
        className={style.cards_box}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {data?.map((product: any) => (
          <div
            key={product.id}
            style={{
              flex: `0 0 ${columnWidth}`,
              boxSizing: "border-box",
            }}
          >
            {renderCard(product)}
          </div>
        ))}
      </div>
{/* 
      <div className={style.pagination_controls}>
        <button
          onClick={() => changePage(currentPage - 1)}
          disabled={currentPage === 1}
          className={`${style.pagination_btn}`}
          style={{ backgroundColor: "#F6F5F3", transform: " rotate(180deg)" }}
        >
          <img src={arrow_right} />
        </button>

        {Array.from(Array(totalPages).keys()).map((_, index) => (
          <button
            key={index}
            onClick={() => changePage(index + 1)}
            className={`${style.pagination_btn} ${style.pagination_item} ${
              currentPage === index + 1 ? style.pagination_active_item : ""
            }`}
          >
            {index + 1}
          </button>
        ))}

        <button
          onClick={() => changePage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`${style.pagination_btn}`}
          style={{ backgroundColor: "#F6F5F3" }}
        >
          <img src={arrow_right} alt="" />
        </button>
      </div> */}

      {/* <div className={style.more_btn_container}>
        <button className={style.more_btn}>Daha çox</button>
      </div> */}
    </div>
  );
}
