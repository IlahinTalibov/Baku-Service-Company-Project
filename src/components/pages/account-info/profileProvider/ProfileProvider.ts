import axios from "axios";
import $axios from "../../../../api/accessories";
import { $api } from "../../../../api/api";

interface ProfileData {
    name: string;
    surname: string;
    email: string;
    number: string;
    address: string;
    fin: string;
    password: string;
    new_password: string;
    confirm_password: string;
    number_prefix: string;
    
}

export class ProfileProvider {
    static async getProfileData() {
        return await $axios.get($api('get_profile_data'));
    }

    static async updateProfile(data: ProfileData) {
        // const apiUrl = $api("/edit-user-profile");
        // console.log("API URL (updateProfile):", apiUrl);  // URL-i konsola çap edirik
        // return await $axios.post(apiUrl,);
        return await axios.post('https://ailemiz.az/api/edit-user-profile', data,{
            headers:{
                Authorization:`Bearer ${localStorage.getItem("BscToken")}` 
            }
        })
        // console.log(data)
    }
}
