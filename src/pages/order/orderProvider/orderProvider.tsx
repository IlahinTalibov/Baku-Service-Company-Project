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
    static async cancelOrder(id: number, reason: string) {
        return await $axios.get($api("cancel_order", {id, reason}));
    }
    static async cancelServiceOrder(id: number, reason: string) {
        return await $axios.get($api("cancel_service_order", {id, reason}));
    }
    static async cancelAccessoryOrder(id: number, reason: string) {
        return await $axios.get($api("cancel_accessory_order", {id, reason}));
    }
}