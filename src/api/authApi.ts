import $axios from "./accessories";
import { $api } from "./api";

export const registerUser = async (userData: {
  name: string;
  email: string;
  number: string;
  number_prefix: number;
  password: string;
  fin: string;
}) => {
  try {
    const response = await $axios.post("/register", userData);
    return response.data;
  } catch (error) {
    console.error("Qeydiyyat zamanı xəta:", error);
    throw error;
  }
};

export const sendForgetPassword = async (email: string) => {
  try {
    const response = await $axios.put("/forget-password", { email });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const verifyOtp = async (email: string, otp: number) => {
  try {
    const response = await $axios.post("/verify-otp", { email, otp });
    return response.data;
  } catch (error) {
    throw new Error("OTP təsdiq edilərkən xəta baş verdi");
  }
};
export const ChangePassword = async (ChangeData: {
  confirm_new_password: string;
  email: string;
  new_password: string;

}) => {
  try {
    const response = await $axios.post($api("post_changepasword"), ChangeData);
    return response.data;
  } catch (error) {
    console.error("Qeydiyyat zamanı xəta:", error);
    throw error;
  }
};
