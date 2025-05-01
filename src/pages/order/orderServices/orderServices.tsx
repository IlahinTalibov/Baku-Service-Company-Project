
// import { AboutProvider } from "../aboutProvider/AboutProvider";

import { OrderProvider } from "../orderProvider/orderProvider";

export default class OrderServices {
  static async allOrder() {
    const res = await OrderProvider.getOrder();
    return res
  }
  static async allServiceOrder() {
    const res = await OrderProvider.getServiceOrder();
    return res
  }
}