import { ProfileProvider } from "../profileProvider/ProfileProvider";
interface ChangePasswordParams {
  new_password: string;
  confirm_new_password: string;
  email: string;
}
export default class ProfileServices {

  static async ProfileData() {
    const res = await ProfileProvider.getProfileData();
    return res.data;
  }

  static async ChangePassword({ new_password, confirm_new_password, email }: ChangePasswordParams) {
    const res = await ProfileProvider.changePassword({new_password, confirm_new_password , email} );
    return res.data;
  }
}

