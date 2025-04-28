import $axios from './accessories';

export const registerUser = async (userData: { name: string; email: string; number: string; number_prefix: number; password: string; fin:string }) => {
    try {
        const response = await $axios.post('/register', userData);
        console.log("register succes")
        return response.data;
    } catch (error) {
        console.error("Qeydiyyat zamanı xəta:", error);
        throw error;
    }
};

export const sendForgetPassword = async (email: string) => {
    try {
        const response = await $axios.put('/forget-password', { email });
        console.log(response.data)
        return response.data;
    } catch (error) {
        throw new Error("OTP göndərilərkən xəta baş verdi");
    }
};


export const verifyOtp = async (email: string, otp: number) => {
    try {
        const response = await $axios.post('/verify-otp', { email, otp });
        return response.data;
    } catch (error) {
        throw new Error("OTP təsdiq edilərkən xəta baş verdi");
    }
};