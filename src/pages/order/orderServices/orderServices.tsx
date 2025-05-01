// import { AboutProvider } from "../aboutProvider/AboutProvider";

import { OrderProvider } from "../orderProvider/orderProvider";

export default class OrderServices {
  static async allOrder() {
    const res = await OrderProvider.getOrder();
    return res;
  }
  static async allServiceOrder() {
    const res = await OrderProvider.getServiceOrder();
    return res;
  }
  static async allAccessoryOrder() {
    const res = await OrderProvider.getAccessoryOrder();
    return res;
  }
  static async cancelOrder(id: number) {
    const res = await OrderProvider.cancelOrder(id);
    return res;
  }
  static async cancelServiceOrder(id: number) {
    const res = await OrderProvider.cancelServiceOrder(id);
    return res;
  }
  static async cancelAccessoryOrder(id: number) {
    const res = await OrderProvider.cancelAccessoryOrder(id);
    return res;
  }
}
