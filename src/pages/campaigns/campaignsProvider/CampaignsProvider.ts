import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";


export class CampaignsProvider{
    static async getLastViewProducts() {
        return await $axios.get($api('last_view_products'));  
    }
}