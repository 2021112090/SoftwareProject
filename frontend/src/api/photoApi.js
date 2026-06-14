import axiosInstance from "./axiosInstance";

export const getPhotos = async () => {
  const response = await axiosInstance.get(
    "/api/photos"
  );

  return response.data;
};

export const searchPhotos = async (keyword) => {
  const response = await axiosInstance.get(
    `/api/photos/search?keyword=${keyword}`
  );

  return response.data;
};

export const uploadPhoto = async (formData) => {
  const response = await axiosInstance.post(
    "/api/photos",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const editPhoto = async (
  photoId,
  photoData
) => {
  const response = await axiosInstance.put(
    `/api/photos/${photoId}`,
    photoData
  );

  return response.data;
};