import { useState } from "react";
import style from "./OrderTable.module.scss";
import OrderFollowModal from "../order-follow-modal/OrderFollowModal";
import status_icon_ from "../../../assets/images/order-history/status_.svg";
import { formatDate } from "../../../extentions/date";
import order_code_icon from "../../../assets/images/order-history/orderCode.svg";
// import person_icon from "../../../assets/images/order-history/person.svg";
import price_icon from "../../../assets/images/order-history/price.svg";
import quantity_icon from "../../../assets/images/order-history/quantity.svg";
import date_icon from "../../../assets/images/order-history/date.svg";
import status_icon from "../../../assets/images/order-history/status.svg";
import EmptyData from "../../emptyData/emptyData";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
type Column = {
  key: string;
  label: string;
};
type Filial = {
  created_at: string;
  name: string;
};

type Order = {
  id: number;
  order_code: string;
  total_price: string;
  full_name: string;
  status_history: [];
  fin_code: string;
  total_quantity: number;
  address: string;
  created_at: string;
  filial: Filial;
  status: {
    id: number;
    name: string;
    color_code: string;
  };
};

type OrderTableProps = {
  title: string;
  orders: Order[];
  columns: Column[];
  statusFilters: {
    id: number;
    name: string;
    color_code: string;
  }[];
  orderType: "default" | "service" | "accessory";
  setReload: (value: boolean) => void;
};

export default function OrderTable({
  title,
  orders,
  columns,
  statusFilters,
  orderType,
  setReload,
}: OrderTableProps) {
  const [isFollowOrderModal, setIsFollowOrderModal] = useState(false);
  const [selectedStatusId, setSelectedStatusId] = useState<number | null>(null);
  const [statusDetail, setStatusDetail] = useState<{
    status: number;
    id: number;
    fin: string;
    order_code: string;
    status_history: never[];
  }>({
    status: 0,
    id: 0,
    fin: "",
    order_code: "",
    status_history: [],
  });
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
  const applyFilter = (statusId: number | null) => {
    setSelectedStatusId(statusId);
  };
  const filteredOrders = selectedStatusId
    ? orders.filter((order) => order.status.id === selectedStatusId)
    : orders;

  return (
    <>
      {orders?.length === 0 ? (
        <EmptyData title={translations.no_orders_data} />
      ) : (
        <div>
          <p className={style.title}>{title}</p>

          {/* Filter buttons */}
          <div className={style.filter_buttons}>
            <button
              className={`${style.filter_btn} ${
                !selectedStatusId ? style.active_filter_btn : ""
              }`}
              onClick={() => applyFilter(null)}
            >
              {translations.all_orders}
            </button>
            {statusFilters?.map((status) => (
              <button
                key={status.id}
                className={`${style.filter_btn} ${
                  selectedStatusId === status.id ? style.active_filter_btn : ""
                }`}
                onClick={() => applyFilter(status.id)}
              >
                {status.name}
              </button>
            ))}
          </div>
          <table className={style.order_table}>
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column.key}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                      }}
                    >
                      {column.key === "status" && (
                        <img
                          style={{ marginBottom: "1px" }}
                          src={status_icon_}
                          alt=""
                        />
                      )}
                      <p>{column.label}</p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order, index) => (
                <tr
                  key={index}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#f0f5fd";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "";
                  }}
                >
                  <td>{order.order_code}</td>
                  <td>{formatDate(order.created_at)}</td>
                  {order.total_price && <td>{order.total_price}</td>}
                  {order.total_quantity && <td>{order.total_quantity}</td>}
                  {(order.filial || order.address) && (
                    <td className={style.adressTable}>
                      {order.filial ? order.filial?.name : order.address}
                    </td>
                  )}
                  <td>
                    <div
                      className={style.table_status_btn}
                      style={{ backgroundColor: order.status?.color_code }}
                    >
                      {order.status?.name}
                    </div>
                  </td>
                  <td>
                    <button
                      onClick={() => {
                        setIsFollowOrderModal(true);
                        setStatusDetail({
                          status: order?.status?.id,
                          id: order.id,
                          fin: order.fin_code,
                          order_code: order.order_code,
                          status_history: order?.status_history,
                        });
                      }}
                      className={style.table_edit_btn}
                    >
                      {translations.track_order}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={style.order_cards_container}>
            {filteredOrders?.map((item, idx) => {
              return (
                <div key={idx} className={style.order_card}>
                  <div className={style.order_rows_container}>
                    <div className={style.display_flex}>
                      <div className={style.order_card_column_item}>
                        <img src={order_code_icon} alt="" />
                        <div>
                          <span>Sifarşin kodu</span>
                          <p>{item.order_code}</p>
                        </div>
                      </div>
                      <div className={style.order_card_column_item}>
                        <img src={date_icon} alt="" />
                        <div>
                          <span>Tarix</span>
                          <p>{formatDate(item.created_at)}</p>
                        </div>
                      </div>
                    </div>
                    <div className={style.display_flex}>
                      {item.total_quantity && (
                        <div className={style.order_card_column_item}>
                          <img src={quantity_icon} alt="" />
                          <div>
                            <span>Ədəd</span>
                            <p>{item.total_quantity}</p>
                          </div>
                        </div>
                      )}
                      {item.total_price && (
                        <div className={style.order_card_column_item}>
                          <img src={price_icon} alt="" />
                          <div>
                            <span>Qiymət</span>
                            <p>{item.total_price}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className={style.display_flex}>
                      <div className={style.order_card_column_item}>
                        <img src={status_icon} alt="" />
                        <div>
                          <span>Status</span>
                          <p>{item.status?.name}</p>
                        </div>
                      </div>
                      {(item.filial || item.address) && (
                        <div className={style.order_card_column_item}>
                          <img src={status_icon} alt="" />
                          <div>
                            <span>Ünvan</span>
                            <p>
                              {item.filial ? item.filial?.name : item.address}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setIsFollowOrderModal(true);
                      setStatusDetail({
                        status: item?.status?.id,
                        id: item.id,
                        fin: item.fin_code,
                        order_code: item.order_code,
                        status_history: item?.status_history,
                      });
                    }}
                    className={style.follow_order_btn}
                  >
                    {translations.track_order}
                  </button>
                </div>
              );
            })}
          </div>
          <OrderFollowModal
            orderType={orderType}
            statusDetail={statusDetail}
            isFollowOrderModal={isFollowOrderModal}
            setIsModalVisible={setIsFollowOrderModal}
            setReload={setReload}
          />
        </div>
      )}
    </>
  );
}
