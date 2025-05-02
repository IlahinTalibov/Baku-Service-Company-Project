import { useEffect, useState } from "react";
import OrderTable from "../../ui/order-table/OrderTable";
import OrderServices from "../../../pages/order/orderServices/orderServices";
import LoadingComponent from "../../LodingComponent/LoadingComponent";

const columns = [
  { key: "order_code", label: "Sifariş kodu" },
  { key: "date", label: "Tarix" },
  { key: "status", label: "Status" },
  { key: "edit", label: "Düzəliş et" },
];

type Status = {
  id: number;
  name: string;
  color_code: string;
};

type Order = {
  id: number;
  order_code: string;
  total_price: string;
  full_name: string;
  fin_code: string;
  total_quantity: number;
  created_at: string;
  status: Status;
  quantity: number;
};

export default function OrderAccessoryHistory() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [statusFilters, setStatusFilters] = useState<Status[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await OrderServices.allAccessoryOrder();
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
  }, []);

  const handleCancelOrder = async (orderId: number) => {
    try {
      await OrderServices.cancelAccessoryOrder(orderId);
      // Sifarişləri yenilə
      setOrders(orders.filter((order) => order.id !== orderId));
    } catch (error) {
      console.error("Sifariş ləğv edilərkən xəta baş verdi", error);
    }
  };

  if (loading) {
    return <LoadingComponent bgColor="#fff" />;
  }

  return (
    <section className="container">
      <OrderTable
        title={"Aksesuar sifarişlərim"}
        orders={orders}
        columns={columns}
        statusFilters={statusFilters}
        orderType="accessory"
        onCancelOrder={handleCancelOrder}
      />
    </section>
  );
}
