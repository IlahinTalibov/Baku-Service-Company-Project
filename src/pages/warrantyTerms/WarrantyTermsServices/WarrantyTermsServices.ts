import { WarrantyProvider } from "../WarrantyTermsProvider/WarrantyTermsProvider"

export default class WarrantyServices {

    static async Warrantry(id: string | undefined) {
        const res = await WarrantyProvider.getWarranty(id)
        return res.data
    }
}