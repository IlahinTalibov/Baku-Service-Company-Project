import { SupportProvider } from "../provider/SupportProvider";

export default class SupportServices {
  static async allChatbotTemplate() {
    const res = await SupportProvider.getChatbotTemplate();
    return res;
  }
  static async childChatbotTemplate(id: number) {
    const res = await SupportProvider.getChildChatbotTemplate(id);
    return res;
  }
}
