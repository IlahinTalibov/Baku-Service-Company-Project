import { LoginProvider } from "../loginProvider/LoginProvider";
import { ILoginRequest } from "../type/Type";

export default class LoginService{
    static async login(payload: ILoginRequest) {
        const res = await LoginProvider.postLogin(payload);
        return res.data;
      }
      static async logout() {
        const res = await LoginProvider.postLogout();
        return res.data;
      }
} 