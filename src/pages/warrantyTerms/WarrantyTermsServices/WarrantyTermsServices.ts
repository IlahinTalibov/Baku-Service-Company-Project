import { WarrantyProvider } from "../WarrantyTermsProvider/WarrantyTermsProvider"

export default class WarrantyServices {

    static async Warrantry() {
        const res = await WarrantyProvider.getWarranty()
        return res.data
    }
}