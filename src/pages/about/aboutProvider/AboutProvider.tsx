import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";

export class AboutProvider {
    static async getAbout() {
        return await $axios.post($api("get_about"));
    }
}