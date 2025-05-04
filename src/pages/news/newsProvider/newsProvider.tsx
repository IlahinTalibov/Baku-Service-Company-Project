import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";

export class NewsProvider {
  static async GetNews() {
    return await $axios.get($api("get_news"));
  }
  static async GetNewsById(slug: string) {
    return await $axios.get($api("get_news_id", { slug }));
  }
}
