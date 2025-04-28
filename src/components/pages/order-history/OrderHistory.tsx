import React from "react";
import OrderTable from "../../ui/order-table/OrderTable";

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
  return (
    <section className="container">
      <OrderTable
        title={"Sifariş tarixi"}
        dataSource={dataSource}
        columns={columns}
        filters={filters}
      />
    </section>
  );
}
