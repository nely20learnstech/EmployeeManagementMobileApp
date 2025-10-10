import api, { setAccessToken } from "./access";

export const login = async (username: string, password: string) => {
  const resp = await api.post("/auth/login/", { username, password });
  const {access, refresh} = resp.data;
  setAccessToken(resp.data.access);
  if (refresh) localStorage.setItem("refresh", refresh)
  return resp.data;
};

export const getMe = async () => {
  const resp = await api.get("/auth/me/");
  return resp.data;
};

export const logout = async () => {
  
  await api.post("/auth/logout/");
  setAccessToken(null);
  localStorage.removeItem("refresh")
  
};
