import axios, { AxiosError, AxiosResponse } from "axios";
import { Base_Url } from "./constants/base_url";

const $axios = axios.create({
  baseURL: Base_Url,
});

$axios.interceptors.request.use(
  async (config) => {
    const token = localStorage.getItem("BscToken");
    const language = localStorage.getItem("bsc-lang") || "";
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    console.log("language", language);

    config.headers["Accept-Language"] = language.toLocaleLowerCase();
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);
$axios.interceptors.response.use(
  async (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

$axios.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError<{ message?: string }>) => {
    // const status = error.response?.status || 500;
    // if (status === 401) {
    //   localStorage.removeItem("BscToken");
    //   alert("Sizin sessiyanız bitmişdir. Yenidən daxil olun.");
    //   window.location.href = "/login";
    // }
    return Promise.reject(error);
  }
);

export default $axios;
