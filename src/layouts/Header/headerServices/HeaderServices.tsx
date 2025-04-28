import { HeaderProvide } from "../headerProvide/HeaderProvider";

export default class HeaderProductCategories {
  // Header product categories üçün məlumat alırıq
  static async AllHeaderProductCategories() {
    const res = await HeaderProvide.getHeaderProductCategories();
    return res;  // Alınan məlumatı qaytarırıq
  }

  // Search product üçün metod, burada searchKeyword parametrini göndəririk
  static async getSearchProduct(searchKeyword: string) {
    const res = await HeaderProvide.getSearchProducts(searchKeyword);  // searchKeyword ilə sorğu göndəririk
    return res;  // Alınan məhsul məlumatlarını qaytarırıq
  }
}
