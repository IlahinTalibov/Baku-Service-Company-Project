import React, { useEffect, useState } from "react";
import style from "./OrderTable.module.scss";
import arrow_right from "../../../assets/images/order-history/arrowRight.svg";
import OrderFollowModal from "../order-follow-modal/OrderFollowModal";
import order_code_icon from "../../../assets/images/order-history/orderCode.svg";
import person_icon from "../../../assets/images/order-history/person.svg";
import price_icon from "../../../assets/images/order-history/price.svg";
import quantity_icon from "../../../assets/images/order-history/quantity.svg";
import date_icon from "../../../assets/images/order-history/date.svg";
import status_icon from "../../../assets/images/order-history/status.svg";
import OrderServices from "../../../pages/order/orderServices/orderServices";
import { formatDate } from "../../../extentions/date";

type Filter = {
  label: string;
};

type Column = {
  key: string;
  label: string;
};

type DataSourceItem = {
  [key: string]: any;
};

type OrderTableProps = {
  title: string;
  dataSource: DataSourceItem[];
  columns: Column[];
  filters: Filter[];
};

type Status = {
  id: number;
  name: string;
  color_code: string;
};

type Filial = {
  created_at: string;
};

type Order = {
  order_code: string;
  total_price: string;
  full_name: string;
  created_at: string;
  status: Status;
  filial: Filial;
};

interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

interface Pagination {
  current_page: number;
  total: number;
  per_page: number;
  totalItems: number;
  next_page_url: string | null;
  prev_page_url: string | null;
  links?: PaginationLink[];
}


export default function OrderTable({
  title,
  dataSource,
  columns,
  filters,
  
}: OrderTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedFilterIndex, setSelectedFilterIndex] = useState(0);
  const [isFollowOrderModal, setIsFollowOrderModal] = useState(false);

  const itemsPerPage = 5;

  const filteredData =
    selectedFilterIndex === 0
      ? dataSource
      : dataSource.filter(
        (item) => item.status === filters[selectedFilterIndex].label
      );

  const lastItemIndex = currentPage * itemsPerPage;
  const firstItemIndex = lastItemIndex - itemsPerPage;
  const currentItems = filteredData.slice(firstItemIndex, lastItemIndex);

  const totalPages = Math.ceil(dataSource.length / itemsPerPage);

  const changePage = (pageNumber: number) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const applyFilter = (index: number) => {
    setCurrentPage(1);
    setSelectedFilterIndex(index);
  };

  const [order, setOrder] = useState<Order[]>([]); // Burada Order[] tipini təyin edirik
  const [filterTab, setFiltertab] = useState<Order[]>([]);
  const fetchData = async () => {
    try {
      const response = await OrderServices.allOrder();
      setOrder(response.data.data.data);
      setFiltertab(response.data.data.data);
    } catch (error) {
      // console.error("Error fetching data", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <p className={style.title}>{title}</p>
      <div className={style.filter_buttons}>
        {order
          .map((item) => item.status.name) // Hər bir status.name'ı çıxarırıq
          .filter((value, index, self) => self.indexOf(value) === index) // Yalnız unikal dəyərləri saxlayırıq
          .map((uniqueStatus, index) => (
            <button
              key={index}
              className={`${style.filter_btn} ${selectedFilterIndex === index ? style.active_filter_btn : ""
                }`}
              onClick={() => applyFilter(index)}
            >
              {uniqueStatus}
            </button>
          ))}
      </div>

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
            className={`${style.pagination_btn} ${style.pagination_item} ${currentPage === index + 1
              ? style.pagination_active_item
              : ""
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
          <img src={arrow_right} />
        </button>
      </div>

      <table className={style.order_table}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>
                <div>{column.label}</div>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {order.map((siparis, index) => (
            <tr
              key={index}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#f0f5fd";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "";
              }}
            >
              <td>{siparis.order_code}</td>
              <td>{formatDate(siparis.filial.created_at)}</td>
              <td>{siparis.total_price}</td>
              <td>{siparis.full_name}</td>
              <td>
                <div
                  className={style.table_status_btn}
                  style={{
                    backgroundColor: siparis.status.color_code,
                  }}
                >
                  {siparis.status.name}
                </div>
              </td>
              <td>
                <button
                  onClick={() => setIsFollowOrderModal(true)}
                  className={style.table_edit_btn}
                >
                  Sifarişi izlə
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={style.order_cards_container}>
        {currentItems?.map((item) => {
          return (
            <div className={style.order_card}>
              <div className={style.order_rows_container}>
                <div className={style.display_flex}>
                  <div className={style.order_card_column_item}>
                    <img src={order_code_icon} />
                    <div>
                      <span>Sifarşin kodu</span>
                      <p>{item.orderCode}</p>
                    </div>
                  </div>
                  <div className={style.order_card_column_item}>
                    <img src={person_icon} />
                    <div>
                      <span>Alıcı</span>
                      <p>{item.customer}</p>
                    </div>
                  </div>
                </div>
                <div className={style.display_flex}>
                  <div className={style.order_card_column_item}>
                    <img src={quantity_icon} />
                    <div>
                      <span>Ədəd</span>
                      <p>{item.price}</p>
                    </div>
                  </div>

                  <div className={style.order_card_column_item}>
                    <img src={price_icon} />
                    <div>
                      <span>Qiymət</span>
                      <p>{item.price}</p>
                    </div>
                  </div>
                </div>

                <div className={style.display_flex}>
                  <div className={style.order_card_column_item}>
                    <img src={date_icon} />
                    <div>
                      <span>Tarix</span>
                      <p>{item.date}</p>
                    </div>
                  </div>

                  <div className={style.order_card_column_item}>
                    <img src={status_icon} />
                    <div>
                      <span>Status</span>
                      <p>{item.status}</p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsFollowOrderModal(true)}
                className={style.follow_order_btn}
              >
                Sifarişi izlə
              </button>
            </div>
          );
        })}
      </div>

      {isFollowOrderModal && (
        <OrderFollowModal setIsModalVisible={setIsFollowOrderModal} />
      )}
    </div>
  );
}
