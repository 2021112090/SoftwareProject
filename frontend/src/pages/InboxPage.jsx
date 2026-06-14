import { useState } from "react";
import Header from "../components/Header";

const dummyMessages = [
  {
    messageId: 101,
    senderId: "user123",
    receiverId: "user456",
    content: "안녕하세요! 사진이 너무 멋져요.",
    timestamp: "2026-06-06 22:00",
  },
  {
    messageId: 102,
    senderId: "user789",
    receiverId: "user456",
    content: "고양이 사진 너무 귀엽네요!",
    timestamp: "2026-06-07 10:30",
  },
];

function InboxPage() {
  const [messages, setMessages] = useState(dummyMessages);

  const handleReply = (messageId) => {
    const text = prompt("답장 내용을 입력하세요");

    if (!text) return;

    alert(`답장 전송\nmessageId=${messageId}\n내용=${text}`);
  };

  const handleDelete = (messageId) => {
    if (!window.confirm("삭제하시겠습니까?")) return;

    setMessages(
      messages.filter((msg) => msg.messageId !== messageId)
    );
  };

  return (
    <>
      <Header />

      <div style={styles.container}>
        <h1>Inbox</h1>

        {messages.map((msg) => (
          <div key={msg.messageId} style={styles.card}>
            <p>
              <strong>From:</strong> {msg.senderId}
            </p>

            <p>{msg.content}</p>

            <small>{msg.timestamp}</small>

            <div style={styles.buttons}>
              <button
                onClick={() => handleReply(msg.messageId)}
                style={styles.reply}
              >
                Reply
              </button>

              <button
                onClick={() => handleDelete(msg.messageId)}
                style={styles.delete}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

const styles = {
  container: {
    maxWidth: "900px",
    margin: "40px auto",
  },

  card: {
    background: "white",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "20px",
    marginBottom: "20px",
  },

  buttons: {
    marginTop: "15px",
    display: "flex",
    gap: "10px",
  },

  reply: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
  },

  delete: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
  },
};

export default InboxPage;