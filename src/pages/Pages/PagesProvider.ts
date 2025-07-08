import $axios from "../../api/accessories";
import { $api } from "../../api/api";

export class PagesProvider {
    static async getPages(id: any | undefined) {
        const token = localStorage.getItem("BscToken");

        return await $axios.get($api("pages", { id }), {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    }
}
