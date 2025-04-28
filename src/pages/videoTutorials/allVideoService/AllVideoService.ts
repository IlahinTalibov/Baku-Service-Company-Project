import { AllVideoProvider } from "../allVideoProvider/AllVideoProvider";

export default class AllVideoServices{

    static async allVideo(){
        const res = await AllVideoProvider.getAllVideo();
        return res.data;
    }
   
}