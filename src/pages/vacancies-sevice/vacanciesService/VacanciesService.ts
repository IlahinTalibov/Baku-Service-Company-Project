import { IVacanci } from "../type/Type";
import { VacanciesProvider } from "../vacanciesProvider/VacanciesProvider"

export default class VacanciesServices {

    static async Vacancies(params?: { vacancies_id?: string }) {
        const res = await VacanciesProvider.getVacancies(params)
        return res.data
    }
    static async PostVacancies(payload: IVacanci, id?: string) {
        const res = await VacanciesProvider.postVacancies(payload, id);
        return res.data;
    }
   static async VacancyDetail(id: string) {
    const res = await VacanciesProvider.getVacancyDetail(id); // Düzgün id ilə çağırırıq
    return res.data;
  }

}