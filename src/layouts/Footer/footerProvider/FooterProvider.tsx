import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";

export class FooterProvide {
  static async getFooterSocialAccountsUrl() {
    try {
      const response = await $axios.get($api("social_accounts"));
      return response;
    } catch (error) {
      console.error("API request error:", error);
      throw error;
    }
  }}