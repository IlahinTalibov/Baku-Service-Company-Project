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
  static async cancelOrder(id: number, reason: string) {
    const res = await OrderProvider.cancelOrder(id, reason);
    return res;
  }
  static async cancelServiceOrder(id: number,reason: string) {
    const res = await OrderProvider.cancelServiceOrder(id, reason);
    return res;
  }
  static async cancelAccessoryOrder(id: number,reason: string) {
    const res = await OrderProvider.cancelAccessoryOrder(id, reason);
    return res;
  }
}
