import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";
import { ILoginRequest } from "../type/Type";

export class LoginProvider {
  static async postLogin(payload: ILoginRequest) {
    return await $axios.post($api("post_login", payload));
  }
  static async postLogout() {
    return await $axios.post($api("post_logout"));
  }
}
