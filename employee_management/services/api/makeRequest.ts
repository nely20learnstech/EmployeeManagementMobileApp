import handleAxiosError from "@/utils/handlers/handleAxiosError";
import axios, { type AxiosRequestConfig } from "axios";
import { BASE_URL } from "../../lib/constants";

// Load token from localStorage on init
let accessToken: string | null = localStorage.getItem("access");

export const setAccessToken = (token: string | null) => {
  accessToken = token;
  if (token) localStorage.setItem("access", token);
  else localStorage.removeItem("access");
};

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, 
});

export const makeRequest = async <T = any>(
    url:  string,
    options: AxiosRequestConfig = {}
): Promise<T> => {
    try {
        const response = await api(url, options)
        return response.data
    }
    catch (error: any){
        handleAxiosError(error);
        throw error;
    }
}

// let accessToken: string | null = null;
// export const setAccessToken = (token: string | null) => {
//   accessToken = token;
// };

// attach access to every request
api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

let isRefreshing = false;
let queue: Array<(token: string | null) => void> = [];

const processQueue = (token: string | null) => {
  queue.forEach((cb) => cb(token));
  queue = [];
};

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          queue.push((token) => {
            if (token) {
              original.headers.Authorization = `Bearer ${token}`;
              resolve(api(original));
            } else reject(error);
          });
        });
      }

      isRefreshing = true;
      try {
        const resp = await axios.post(
          "http://127.0.0.1:8000/api/v1/auth/refresh/",
          {},
          { withCredentials: true }
        );
        const newAccess = resp.data.access;
        setAccessToken(newAccess);
        processQueue(newAccess);
        original.headers.Authorization = `Bearer ${newAccess}`;
        return api(original);
      } catch (err) {
        setAccessToken(null);
        processQueue(null);
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  }
);

export default api;
