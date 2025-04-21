import axios from "axios";
import $axios from "../../../../api/accessories";
import { $api } from "../../../../api/api";


interface ChangePasswordParams {
    new_password: string;
    confirm_new_password: string;
    email: string;
}
export class ProfileProvider {
    static async getProfileData() {
        return await $axios.get($api('get_profile_data'));
    }
    static async changePassword({ new_password, confirm_new_password, email }: ChangePasswordParams) {
        return await axios.post('http://ailemiz.az/api/changePassword' , {
            new_password,
            confirm_new_password,
            email,
        });
    }
}

