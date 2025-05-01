import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";

export class OrderProvider {
    static async getOrder() {
        return await $axios.get($api("get_order"));
    }
    static async getServiceOrder() {
        return await $axios.get($api("get_order_services"));
    }
    static async getAccessoryOrder() {
        return await $axios.get($api("get_order_accessory"));
    }
    static async cancelOrder(id: number) {
        return await $axios.get($api("cancel_order", {id}));
    }
    static async cancelServiceOrder(id: number) {
        return await $axios.get($api("cancel_service_order", {id}));
    }
    static async cancelAccessoryOrder(id: number) {
        return await $axios.get($api("cancel_accessory_order", {id}));
    }
}