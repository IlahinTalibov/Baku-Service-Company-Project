import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";

export class WarrantyProvider {
    static async getWarranty(id: any | undefined) {
        const token = localStorage.getItem("BscToken");

        return await $axios.get($api("pages", { id }), {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    }
}
