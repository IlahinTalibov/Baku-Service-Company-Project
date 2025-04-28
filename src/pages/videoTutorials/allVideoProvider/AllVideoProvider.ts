import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";


export class AllVideoProvider{
    static async getAllVideo() {
        return await $axios.get($api('get_all_videos'));  
    }
}