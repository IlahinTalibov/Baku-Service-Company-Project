import React, { useEffect, useState } from "react";
import OrderTable from "../../ui/order-table/OrderTable";
import OrderServices from "../../../pages/order/orderServices/orderServices";

const columns = [
  { key: "orderCode", label: "Sifariş kodu" },
  { key: "date", label: "Tarix" },
  { key: "price", label: "Qiymət" },
  { key: "customer", label: "Alıcı" },
  { key: "status", label: "Status" },
  { key: "edit", label: "Düzəliş et" },
];

const dataSource = [
  {
    orderCode: "8907802678",
    date: "11.12.2024",
    price: "1 ədəd",
    customer: "Günar Mərdanova",
    status: "Ləğv olunan sifarişlər",
    statusColor: "#D7E35F",
  },
  {
    orderCode: "8907802678",
    date: "11.12.2024",
    price: "1 ədəd",
    customer: "Günar Mərdanova",
    status: "Davam edən sifarişlər",
    statusColor: "#4CAF50",
  },
  {
    orderCode: "8907802678",
    date: "11.12.2024",
    price: "1 ədəd",
    customer: "Günar Mərdanova",
    status: "Geri qaytarılan sifarişlər",
    statusColor: "#F44336",
  },
  {
    orderCode: "8907802678",
    date: "11.12.2024",
    price: "1 ədəd",
    customer: "Günar Mərdanova",
    status: "Davam edən sifarişlər",
    statusColor: "#4CAF50",
  },
];

const filters = [
  { label: "Bütün" },
  { label: "Davam edən sifarişlər" },
  { label: "Ləğv olunan sifarişlər" },
  { label: "Geri qaytarılan sifarişlər" },
];



export default function OrderHistory() {

  // const [order, setOrder] = useState([])

  // const fetchData = async () => {
  //   try {
  //     const response = await OrderServices.allOrder();
  //     // console.log("API Response:", response.data.data.description);
  //     console.log("order", response.data.data.data)
  //     setOrder(response.data.data.data)
  //   } catch (error) {
  //     // console.error("Error fetching data", error);

  //   }
  // };
  // useEffect(() => {
  //   fetchData();
  // }, []);

  return (
    <section className="container">
      <OrderTable
        title={"Sifariş tarixi"}
        dataSource={dataSource}
        columns={columns}
        filters={filters}
        // order={order}
      />
    </section>
  );
}
