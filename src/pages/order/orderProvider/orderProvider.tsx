import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";

export class OrderProvider {
    static async getOrder() {
        return await $axios.get($api("get_order"));
    }
}