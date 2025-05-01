import React, { useEffect, useState } from "react";
import HomeProductCard from "../../product-card-home/HomeProductCard";
import arrow_right from "../../../assets/images/order-history/arrowRight.svg";
import style from "./products.module.scss";
import $axios from "../../../api/accessories";

interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

interface Pagination {
  currentPage: number;
  totalPages: number;
  perPage: number;
  totalItems: number;
  next_page_url: string | null;
  prev_page_url: string | null;
  links?: PaginationLink[];
}

export default function ProductsItemListForFilter({
  columns,
  data,
  renderCard,
  pagination,
  onPageChange,
}: {
  columns: number;
  data: any;
  renderCard: (item: any) => JSX.Element;
  pagination: Pagination;
  onPageChange: (page: number) => void;
}) {
  const [columnWidth, setColumnWidth] = useState(
    `calc(${100 / columns}% - 30px)`
  );

  const handlePageClick = (url: string | null) => {
    if (!url) return;

    // Extract page number from URL
    const pageMatch = url.match(/page=(\d+)/);
    if (pageMatch && pageMatch[1]) {
      const pageNumber = parseInt(pageMatch[1], 10);
      onPageChange(pageNumber);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 993) {
        setColumnWidth("calc(50% - 30px)");
      } else {
        setColumnWidth(`calc(${100 / columns}% - 14px)`);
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
        {data?.map((product: any, index: number) => (
          <div
            key={index}
            style={{
              flex: `0 0 ${columnWidth}`,
              boxSizing: "border-box",
            }}
          >
            {renderCard(product)}
          </div>
        ))}
      </div>

      {pagination.totalPages > 1 && (
        <div className={style.pagination_controls}>
          {/* Previous Button */}
          <button
            onClick={() => handlePageClick(pagination.prev_page_url)}
            disabled={!pagination.prev_page_url}
            className={`${style.pagination_btn}`}
            style={{ backgroundColor: "#F6F5F3", transform: "rotate(180deg)" }}
          >
            <img src={arrow_right} alt="Previous" />
          </button>

          {/* Page Numbers - Using links if available, otherwise fallback */}
          {pagination.links
            ? pagination.links.slice(1, -1).map((link, index) => (
                <button
                  key={index}
                  onClick={() => handlePageClick(link.url)}
                  disabled={!link.url || link.active}
                  className={`${style.pagination_btn} ${
                    style.pagination_item
                  } ${link.active ? style.pagination_active_item : ""}`}
                >
                  {link.label}
                </button>
              ))
            : Array.from({ length: pagination.totalPages }, (_, index) => (
                <button
                  key={index}
                  onClick={() => onPageChange(index + 1)}
                  className={`${style.pagination_btn} ${
                    style.pagination_item
                  } ${
                    pagination.currentPage === index + 1
                      ? style.pagination_active_item
                      : ""
                  }`}
                >
                  {index + 1}
                </button>
              ))}

          {/* Next Button */}
          <button
            onClick={() => handlePageClick(pagination.next_page_url)}
            disabled={!pagination.next_page_url}
            className={`${style.pagination_btn}`}
            style={{ backgroundColor: "#F6F5F3" }}
          >
            <img src={arrow_right} alt="Next" />
          </button>
        </div>
      )}
    </div>
  );
}
