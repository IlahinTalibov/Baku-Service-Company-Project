import React, { useEffect, useState } from "react";
import OrderTable from "../../ui/order-table/OrderTable";
import OrderServices from "../../../pages/order/orderServices/orderServices";
import LoadingComponent from "../../LodingComponent/LoadingComponent";
import EmptyData from "../../emptyData/emptyData";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";

type Status = {
  id: number;
  name: string;
  color_code: string;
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
  fin_code: string;
  status_history: [];
  total_quantity: number;
  created_at: string;
  status: Status;
  address: string;
  filial: Filial;
  quantity: number;
};
export default function OrderHistory() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [statusFilters, setStatusFilters] = useState<Status[]>([]);
  const [loading, setLoading] = useState(false);
  const [reload, setReload] = useState(false);

 const translations = useSelector(
      (state: RootState) => state.translations.data
    );
  const columns = [
    { key: "order_code", label: translations?.order_code },
    { key: "date", label: translations?.date },
    { key: "price", label: translations?.price },
    { key: "quantity", label: translations?.quantity },
    { key: "address", label: translations?.address },
    { key: "status", label: translations?.status },
    { key: "edit", label: translations?.edit },
  ];

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await OrderServices.allOrder();
      setOrders(response.data.data);
      const uniqueStatuses = response.data.data
        .map((item: Order) => item.status)
        .filter(
          (status: Status, index: number, self: Status[]) =>
            self.findIndex((s) => s.id === status.id) === index
        );
      setStatusFilters(uniqueStatuses);
    } catch (error) {
      console.error("Error fetching data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [reload]);

 if (loading) {
    return (
      <div style={{ padding: 20 }}>
        <LoadingComponent
          baseColor="#e5e7eb"
          highlightColor="#f3f4f6"
          height={30}
          width={200}
        />
        <LoadingComponent count={2} />
      </div>
    );
  }

  return (
    <section className="container">
      {orders?.length === 0 ? (
        <EmptyData title="Sizin hal hazırda heç bir sifarişiniz yoxdur." />
      ) : (
        <OrderTable
          title={translations.my_orders}
          orders={orders}
          columns={columns}
          statusFilters={statusFilters}
          orderType="default"
          setReload={setReload}
        />
      )}
    </section>
  );
}
