import { NewsProvider } from "../newsProvider/newsProvider";

export default class NewsServices {
    static async Getnews() {
        try {
            const response = await NewsProvider.GetNews();
            console.log("news", response)
            return response;
        } catch (error) {
            throw error;
        }
    }
}
