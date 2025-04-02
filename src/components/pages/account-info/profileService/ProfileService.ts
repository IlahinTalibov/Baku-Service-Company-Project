import { ProfileProvider } from "../profileProvider/ProfileProvider";

export default class ProfileServices{

   static async ProfileData() {
     const res = await ProfileProvider.getProfileData();
     return res.data;
   }
   
}