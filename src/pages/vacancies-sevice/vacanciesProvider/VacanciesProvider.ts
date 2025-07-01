import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";
import { IVacanci } from "../type/Type";

export class VacanciesProvider {
  static async getVacancies(params?: { vacancies_id?: string }) {
    return await $axios.get($api("get_vacancies", params));
  }
  static async postVacancies(payload: IVacanci, id?: string) {
    return await $axios.post($api("create_vacancy", { id }), payload);
  }
     static async getVacancyDetail(id: string) {
    // URL-i dinamik tərtib edirik
    const url = `/vacancy/${id}`;  // Burada id path parametr kimi istifadə olunur
    return await $axios.get(url); // Düzgün URL ilə sorğu göndəririk
  }
}
