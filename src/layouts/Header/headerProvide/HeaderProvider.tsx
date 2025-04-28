import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";

export class HeaderProvide {
    // HeaderProductCategories üçün sorğu
    static async getHeaderProductCategories() {
        const language = "en";  // dil təyin edilir

        const headers = {
            "Accept-Language": language,  // Başlıqda dil təyin edirik
        };

        try {
            const response = await $axios.get($api("get_header_categories"), { headers });
            console.log("Response received:", response);
            return response;  // Cavabı qaytarır
        } catch (error) {
            console.error("API request error:", error);
            throw error;  // Xətanı atır
        }
    }

    // Axtarış məhsullarını gətirmək üçün sorğu
    static async getSearchProducts(searchKeyword: string) {
        const language = "en";  // Dil təyin edilir

        const headers = {
            "Accept-Language": language,  // Başlıqda dil təyin edirik
        };

        try {
            // Axtarış açar sözü ilə GET sorğusu göndəririk
            const response = await $axios.get($api("get_search_product"), {
                headers,
                params: { keyword: searchKeyword },  // Parametr olaraq searchKeyword göndəririk
            });

            console.log("search product", response);
            return response;  // Cavabı qaytarır
        } catch (error) {
            console.log("search error", error);
            throw error;  // Xətanı atır
        }
    }
}
