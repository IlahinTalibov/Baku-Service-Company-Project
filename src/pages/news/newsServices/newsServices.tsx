import { NewsProvider } from "../newsProvider/newsProvider";

export default class NewsServices {
  static async Getnews() {
    try {
      const response = await NewsProvider.GetNews();
      return response;
    } catch (error) {
      throw error;
    }
  }
  static async GetNewsById(slug: string) {
    try {
      const response = await NewsProvider.GetNewsById(slug);
      return response;
    } catch (error) {
      throw error;
    }
  }
}
