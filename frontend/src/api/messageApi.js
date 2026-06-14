import axiosInstance from "./axiosInstance";

export const sendMessage = async (
  receiverId,
  content
) => {
  const response = await axiosInstance.post(
    "/api/messages",
    {
      receiverId,
      content,
    }
  );

  return response.data;
};

export const getMessages = async () => {
  const response = await axiosInstance.get(
    "/api/messages"
  );

  return response.data;
};

export const replyMessage = async (
  messageId,
  content
) => {
  const response = await axiosInstance.post(
    `/api/messages/${messageId}/reply`,
    {
      content,
    }
  );

  return response.data;
};

export const deleteMessage = async (
  messageId
) => {
  const response = await axiosInstance.delete(
    `/api/messages/${messageId}`
  );

  return response.data;
};