import { AdressProvider } from "../adressProvider/AdressProvider";

export default class AdressServices{

    static async getAdress(){
        const res = await AdressProvider.getAdress();
        return res.data;
    }
   
}