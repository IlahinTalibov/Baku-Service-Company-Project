import { ContactProvider } from "../ContactProvider/ContactProvider"; 

export default class ContactServices {
  static async PostContact(postData: { full_name: string; number_prefix: string; number: string; email: string; text: string }) {
    try {
      const response = await ContactProvider.PostContact(postData);
      console.log("feedback",response)
      return response;
    } catch (error) {
      throw error;
    }
  }
}
