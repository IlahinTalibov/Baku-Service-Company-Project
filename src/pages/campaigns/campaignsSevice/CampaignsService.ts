import { CampaignsProvider } from "../campaignsProvider/CampaignsProvider";

export default class CampaignsServices{

   static async lastViewProducts() {
     const res = await CampaignsProvider.getLastViewProducts();
     return res.data;
   }
   
}