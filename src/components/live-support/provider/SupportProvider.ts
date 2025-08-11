import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";

export class SupportProvider {
  static async getChatbotTemplate() {
    return await $axios.get($api("chatbot_template"));
  }
  static async getChildChatbotTemplate(id: number) {
    return await $axios.get($api("chatbot_template_id", { id }));
  }
}
