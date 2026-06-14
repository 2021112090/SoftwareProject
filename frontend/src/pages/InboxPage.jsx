import { useEffect, useState } from "react";
import Header from "../components/Header";
import {
  getMessages,
  replyMessage,
  deleteMessage,
} from "../api/messageApi";

function InboxPage() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const loadMessages = async () => {
      try {
        const userId = localStorage.getItem("userId");

        const result = await getMessages(userId);

        setMessages(result.data.messages);
      } catch (error) {
        console.error(error);
        alert("메시지를 불러오지 못했습니다.");
      }
    };

    loadMessages();
  }, []);

  const handleReply = async (messageId) => {
    const content = prompt("답장 내용을 입력하세요.");

    if (!content) return;

    try {
      const userId = localStorage.getItem("userId");

      const result = await replyMessage(
        messageId,
        userId,
        content
      );

      alert(result.message);

      window.location.reload();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "답장 실패"
      );
    }
  };

  const handleDelete = async (messageId) => {
    const ok = window.confirm(
      "정말 삭제하시겠습니까?"
    );

    if (!ok) return;

    try {
      const userId = localStorage.getItem("userId");

      const result = await deleteMessage(
        messageId,
        userId
      );

      alert(result.message);

      window.location.reload();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "삭제 실패"
      );
    }
  };

  return (
    <>
      <Header />

      <div style={styles.container}>
        <h1>Inbox</h1>

        {messages.length === 0 ? (
          <p>받은 메시지가 없습니다.</p>
        ) : (
          messages.map((message) => (
            <div
              key={message.messageId}
              style={styles.card}
            >
              <p>
                <strong>ID:</strong>{" "}
                {message.messageId}
              </p>

              <p>
                <strong>From:</strong>{" "}
                {message.senderId}
              </p>

              <p>
                <strong>Message:</strong>{" "}
                {message.content}
              </p>

              <p style={styles.time}>
                {message.timestamp}
              </p>

              <button
                onClick={() =>
                  handleReply(message.messageId)
                }
                style={styles.replyButton}
              >
                Reply
              </button>

              <button
                onClick={() =>
                  handleDelete(message.messageId)
                }
                style={styles.deleteButton}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

const styles = {
  container: {
    padding: "40px",
  },

  card: {
    background: "white",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "16px",
    marginBottom: "16px",
  },

  time: {
    color: "#888",
    fontSize: "12px",
    marginTop: "8px",
  },

  replyButton: {
    marginTop: "10px",
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
  },

  deleteButton: {
    marginTop: "10px",
    marginLeft: "10px",
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    background: "#dc2626",
    color: "white",
    cursor: "pointer",
  },
};

export default InboxPage;