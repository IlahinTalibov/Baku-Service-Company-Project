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
            console.log("Response received:", response);  
            return response;
        } catch (error) {
            console.error("API request error:", error);
            throw error;  
        }
    }
}
