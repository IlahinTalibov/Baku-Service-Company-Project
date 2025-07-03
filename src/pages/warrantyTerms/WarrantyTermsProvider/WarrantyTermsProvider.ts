import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";
;

export class WarrantyProvider {
    static async getWarranty() {
        return await $axios.get($api("pages"));
    }

}
