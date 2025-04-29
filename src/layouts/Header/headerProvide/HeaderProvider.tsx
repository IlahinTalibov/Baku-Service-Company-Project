import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";

export class HeaderProvide {
  static async getHeaderProductCategories() {
    const language = "en";
    const headers = {
      "Accept-Language": language,
    };

    try {
      const response = await $axios.get($api("get_header_categories"), {
        headers,
      });
      return response;
    } catch (error) {
      console.error("API request error:", error);
      throw error;
    }
  }
  static async getSearchProducts(searchKeyword: string) {
    const language = "en";
    const headers = {
      "Accept-Language": language,
    };
    try {
      const response = await $axios.get($api("get_search_product"), {
        headers,
        params: { keyword: searchKeyword },
      });
      return response;
    } catch (error) {
      console.log("search error", error);
      throw error;
    }
  }
  static async getFilterItems(id: number) {
    const language = "en";
    const headers = {
      "Accept-Language": language,
    };
    try {
      const response = await $axios.get($api("filter_items_id", { id }), {
        headers,
      });
      return response;
    } catch (error) {
      console.log("search error", error);
      throw error;
    }
  }

  static async getFilterData(payload: number) {
    const language = "en";
    const headers = {
      "Accept-Language": language,
    };
    try {
      const response = await $axios.post($api("filter_data"), payload, { headers });
      return response;
    } catch (error) {
      console.log("search error", error);
      throw error;
    }
  }
}
