import { BASE_URL } from "@/lib/constants";
import handleAxiosError from "@/utils/handlers/handleAxiosError";
import axios, { type AxiosRequestConfig } from "axios";
import * as Keychain from "react-native-keychain";
import * as SecureStore from 'expo-secure-store';
// Load token from localStorage on init
let accessToken: string | null = null;

// async () => {
//   const credentials = await Keychain.getGenericPassword({
//     service: "accessToken",
//   });

//   if (credentials) accessToken = credentials.password;
// };


export const getAccessToken = async () => {
  accessToken = await SecureStore.getItemAsync('accessToken');
  return accessToken;
};


// export const setAccessToken = async (token: string | null) => {
//   accessToken = token;
//   if (token) {
//     await Keychain.setGenericPassword("access", token, {
//       service: "accessToken",
//     });
//   } else {
//     await Keychain.resetGenericPassword({ service: "accessToken" });
//   }
// };

export const setAccessToken = async (token: string | null) => {
  accessToken = token;
  if (token) {
    await SecureStore.setItemAsync('accessToken', token);
  } else {
    await SecureStore.deleteItemAsync('accessToken');
  }
};

// Axios instance
const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const makeRequest = async <T = any>(
  url: string,
  options: AxiosRequestConfig = {}
): Promise<T> => {
  try {
    const response = await api(url, options);
    return response.data;
  } catch (error: any) {
    handleAxiosError(error);
    throw error;
  }
};

// let accessToken: string | null = null;
// export const setAccessToken = (token: string | null) => {
//   accessToken = token;
// };

// Attach access token to every request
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
          `${BASE_URL}/auth/refresh/`,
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
