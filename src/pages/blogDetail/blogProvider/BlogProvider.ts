import $axios from "../../../api/accessories";
import { $api } from "../../../api/api";


export class BlogProvider{
    static async getBlogById(params:{blog_id: string | undefined}) {
        return await $axios.get($api('get_blog_by_id', params));  
    }
    static async getAllBlog() {
        return await $axios.get($api('get_all_blogs'));  
    }
}