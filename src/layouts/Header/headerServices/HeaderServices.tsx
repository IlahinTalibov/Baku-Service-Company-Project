
import { HeaderProvide } from "../headerProvide/HeaderProvider";

export default class HeaderProductCategories {
  static async AllHeaderProductCategories() {
    const res = await HeaderProvide.getHeaderProductCategories();
    return res
  }
}