import { BasketProvider } from "../basketProvider/BasketProvider";

export default class BasketServices {
  static async AllBasket() {
    const res = await BasketProvider.getAllBasket();
    return res.data;
  }
  static async AddBasket(payload: { product_id: number; quantity: number }) {
    const res = await BasketProvider.postAddBasket(payload);
    return res.data;
  }
  static async CreateOrder(payload: any) {
    const res = await BasketProvider.createOrder(payload);
    return res.data;
  }
  static async UpdateBasket(payload: { product_id: number; quantity: number }) {
    const res = await BasketProvider.putBasket(payload);
    return res.data;
  }
  static async DeleteBasket(id: number) {
    const res = await BasketProvider.deleteBasket(id);
    return res.data;
  }
  static async ClearBasket() {
    const res = await BasketProvider.clearBasket();
    return res.data;
  }
  static async TotalBasket() {
    const res = await BasketProvider.getTotalBasket();
    return res.data;
  }
  static async AllFilials(){
    const res=await BasketProvider.getFilials()
    return res
  }
}
