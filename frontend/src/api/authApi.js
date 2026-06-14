import axiosInstance from "./axiosInstance";

export const signUp = async (userData) => {
  const response = await axiosInstance.post(
    "/api/auth/signup",
    userData
  );

  return response.data;
};

export const signIn = async (loginData) => {
  const response = await axiosInstance.post(
    "/api/auth/signin",
    loginData
  );

  return response.data;
};

export const signOut = async () => {
  const response = await axiosInstance.post(
    "/api/auth/signout"
  );

  return response.data;
};