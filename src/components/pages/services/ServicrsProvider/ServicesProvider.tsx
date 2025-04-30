
import $axios from "../../../../api/accessories";
import { $api } from "../../../../api/api";

export class ServicesProvider {
    static async getSelectedServices() {
        const language = "en";

        const headers = {
            "Accept-Language": language,
        };

        try {
            const response = await $axios.get($api("selected_services"), { headers });
            console.log("Response received:", response);
            return response;
        } catch (error) {
            console.error("API request error:", error);
            throw error;
        }
    }
    static async PostRepair(postData: any) {
        return await $axios.post($api("post_repair"), postData)
    }
    static async PostOrder(postData: any) {
        return await $axios.post($api("post_order"), postData)
    }
    static async getOrderCategory() {
        const language = "en";

        const headers = {
            "Accept-Language": language,
        };
        return await $axios.get($api("get_order_category"),{headers})
    }

}
