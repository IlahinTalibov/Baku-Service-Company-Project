import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";

export class BasketProvider {
  static async getAllBasket() {
    return await $axios.get($api("basket"));
  }
  static async postAddBasket(payload: {
    product_id: number;
    quantity: number;
  }) {
    return await $axios.post($api("basket", payload));
  }
  static async createOrder(payload: any) {
    return await $axios.post($api("create_order"), payload);
  }
  static async putBasket(payload: { product_id: number; quantity: number }) {
    return await $axios.put($api("basket", payload));
  }
  static async deleteBasket(id: number) {
    return await $axios.delete($api("remove_basket", { id }));
  }
  static async clearBasket() {
    return await $axios.delete($api("basket"));
  }
  static async getTotalBasket() {
    return await $axios.get($api("total_basket"));
  }
  static async getFilials() {
    return await $axios.get($api("get_filials"));
  }
}
