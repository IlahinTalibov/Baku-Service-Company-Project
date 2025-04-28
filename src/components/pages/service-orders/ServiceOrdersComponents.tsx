import React, { useState } from "react";
import OrderTable from "../../ui/order-table/OrderTable";
import OrdersFollowModal from "./OrdersFollowModal";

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
    status: "Davam edən sifarişlər",
    statusColor: "#D7E35F",
  },
  {
    orderCode: "8907802678",
    date: "11.12.2024",
    price: "1 ədəd",
    customer: "Günar Mərdanova",
    status: "Davam edən sifarişlər",
    statusColor: "#D7E35F",
  },
  {
    orderCode: "8907802678",
    date: "11.12.2024",
    price: "1 ədəd",
    customer: "Günar Mərdanova",
    status: "Ləğv olunan sifarişlər",
    statusColor: "#F44336",
  },
  {
    orderCode: "8907802678",
    date: "11.12.2024",
    price: "1 ədəd",
    customer: "Günar Mərdanova",
    status: "Davam edən sifarişlər",
    statusColor: "#D7E35F",
  },
];

const filters = [
  { label: "Bütün" },
  { label: "Davam edən sifarişlər" },
  { label: "Ləğv olunan sifarişlər" },
];

export default function ServiceOrdersComponents() {
  return (
    <section className="container">
      <OrderTable
        title={"Xidmət sifariş tarixçəsi"}
        dataSource={dataSource}
        columns={columns}
        filters={filters}
      />
    </section>
  );
}
