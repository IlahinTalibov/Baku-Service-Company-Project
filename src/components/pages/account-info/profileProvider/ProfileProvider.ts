import $axios from "../../../../api/accessories";
import { $api } from "../../../../api/api";



export class ProfileProvider{
    static async getProfileData() {
        return await $axios.get($api('get_profile_data'));  
    }
}