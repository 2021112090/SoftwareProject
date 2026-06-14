import axiosInstance from "./axiosInstance";

export const getUsers = async () => {
  const response = await axiosInstance.get(
    "/api/users"
  );

  return response.data;
};