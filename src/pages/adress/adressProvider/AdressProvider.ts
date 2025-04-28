import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";


export class AdressProvider{
    static async getAdress() {
        return await $axios.get($api('get_adress'));  
    }
}