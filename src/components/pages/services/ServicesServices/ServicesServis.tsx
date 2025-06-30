import { ServicesProvider } from "../ServicrsProvider/ServicesProvider";


export default class SelectedServices {
  static async SelectedServices() {
    const res = await ServicesProvider.getSelectedServices();
    return res
    // console.log("res.data" , res.data)
  }
  static async PostRepair(postData: any) {
    try {
      const response = await ServicesProvider.PostRepair(postData);
      console.log("feedback", response);
      return response;
    } catch (error) {
      throw error;
    }
  }
  static async PostAssembling(postData: any) {
    try {
      const response = await ServicesProvider.PostAssembling(postData);
      console.log("feedback", response);
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async PostOrder(postData: any) {
    try {
      const response = await ServicesProvider.PostOrder(postData);
      // console.log("feedback", response);
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async ServicesOrder() {
    const res = await ServicesProvider.getOrderCategory();
    return res;
  }
  static async ServicesOrderBrands(){
    const res=await ServicesProvider.getServicesBrands()
    return res
  }

}