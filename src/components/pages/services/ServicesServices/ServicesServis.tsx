import { ServicesProvider } from "../ServicrsProvider/ServicesProvider";


export default class SelectedServices{
    static async SelectedServices(){
      const res=await ServicesProvider.getSelectedServices();
      return res
      // console.log("res.data" , res.data)
    }
}