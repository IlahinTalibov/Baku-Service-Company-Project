import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";

export class ContactProvider {
    static async PostContact(postData: { full_name: string; number_prefix: string; number: string; email: string; text: string }) {
        return await $axios.post($api("post_contact"),postData)
    }
}