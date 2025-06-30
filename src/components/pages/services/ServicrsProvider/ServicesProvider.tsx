import $axios from "../../../../api/accessories";
import { $api } from "../../../../api/api";

export class ServicesProvider {
  static async getSelectedServices() {
    try {
      const response = await $axios.get($api("selected_services"));
      console.log("Response received:", response);
      return response;
    } catch (error) {
      console.error("API request error:", error);
      throw error;
    }
  }
  static async PostRepair(postData: any) {
    return await $axios.post($api("post_repair"), postData);
  }
  static async PostAssembling(postData: any) {
    return await $axios.post($api("post_assembling"), postData);
  }
  static async PostOrder(postData: any) {
    return await $axios.post($api("post_order"), postData);
  }
  static async getOrderCategory() {
    return await $axios.get($api("get_order_category"));
  }
  static async getServicesBrands() {
    return await $axios.get($api("get_ServicesBrands"));

  }
}
