
// import { AboutProvider } from "../aboutProvider/AboutProvider";

import { OrderProvider } from "../orderProvider/orderProvider";

export default class OrderServices {
  static async allOrder() {
    const res = await OrderProvider.getOrder();
    console.log("about",res)
    return res
  }
}