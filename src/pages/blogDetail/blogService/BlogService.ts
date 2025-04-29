import { BlogProvider } from "../blogProvider/BlogProvider"

export default class BlogServices {

    static async blogById(params: { blog_id: string | undefined }) {
        const res = await BlogProvider.getBlogById(params)

        return res.data
    }
    static async allBlog() {
        const res = await BlogProvider.getAllBlog()

        return res.data
    }

}