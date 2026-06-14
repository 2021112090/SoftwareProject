import axiosInstance from "./axiosInstance";

export const getPhotos = async (userId) => {
  const response = await axiosInstance.get(
    `/api/photos?user_id=${userId}`
  );

  return response.data;
};

export const searchPhotos = async (keyword) => {
  const response = await axiosInstance.get(
    `/api/photos/search?keyword=${keyword}`
  );

  return response.data;
};

export const uploadPhoto = async (
  userId,
  formData
) => {
  const response = await axiosInstance.post(
    `/api/photos?user_id=${userId}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const editPhoto = async (photoId, userId, photoData) => {
  const response = await axiosInstance.put(
    `/api/photos/${photoId}?user_id=${userId}`,
    photoData
  );

  return response.data;
};