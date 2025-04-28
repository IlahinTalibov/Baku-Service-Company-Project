import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";

export class HeaderProvide {
    static async getHeaderProductCategories() {
        const language = "en";
        const headers = {
            "Accept-Language": language,
        };

        try {
            const response = await $axios.get($api("get_header_categories"), { headers });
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

            console.log("search product", response);
            return response; 
        } catch (error) {
            console.log("search error", error);
            throw error; 
        }
    }
}
