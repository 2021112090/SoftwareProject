import axiosInstance from "./axiosInstance";

export const getMessages = async (userId) => {
  const response = await axiosInstance.get(
    `/api/messages?user_id=${userId}`
  );

  return response.data;
};

export const sendMessage = async (
  userId,
  receiverId,
  content
) => {
  const response = await axiosInstance.post(
    `/api/messages?user_id=${userId}`,
    {
      receiver_id: receiverId,
      content,
    }
  );

  return response.data;
};

export const replyMessage = async (
  messageId,
  userId,
  content
) => {
  const response = await axiosInstance.post(
    `/api/messages/${messageId}/reply?user_id=${userId}`,
    {
      content,
    }
  );

  return response.data;
};

export const deleteMessage = async (
  messageId,
  userId
) => {
  const response =
    await axiosInstance.delete(
      `/api/messages/${messageId}?user_id=${userId}`
    );

  return response.data;
};