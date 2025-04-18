import $axios from './accessories'; 

export const registerUser = async (userData: { name: string; email: string; number: string; number_prefix: number; password: string }) => {
    try {
        const response = await $axios.post('/register', userData); 
        console.log("register succes")
        return response.data; 
    } catch (error) {
        console.error("Qeydiyyat zamanı xəta:", error);
        throw error; 
    }
};
