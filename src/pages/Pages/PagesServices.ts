import { PagesProvider } from "./PagesProvider"

export default class PagesServices {

    static async Pages(id: string | undefined) {
        const res = await PagesProvider.getPages(id)
        return res.data
    }
}