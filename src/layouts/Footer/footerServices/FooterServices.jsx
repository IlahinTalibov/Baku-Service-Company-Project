import { FooterProvide } from "../footerProvider/FooterProvider";

export default class FooterService {
    static async AllFooterSocialAccounts() {
        const res = await FooterProvide.getFooterSocialAccountsUrl();
        return res;
    }
}