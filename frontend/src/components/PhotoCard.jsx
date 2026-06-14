function PhotoCard({
  photo,
  currentUserId,
  onEdit,
  onMessage,
}) {
  const isOwner =
    photo.uploaderId === currentUserId;

  return (
    <div style={styles.card}>
      <div style={styles.imageBox}>
        {photo.filePath ? (
          <img
            src={`http://127.0.0.1:8000${photo.filePath}`}
            alt={photo.description}
            style={styles.image}
          />
        ) : (
          <span>Photo</span>
        )}
      </div>

      <div style={styles.content}>
        <p>
          <strong>Uploader:</strong>{" "}
          {photo.uploaderId}
        </p>

        <p>
          <strong>Description:</strong>{" "}
          {photo.description}
        </p>

        <p>
          <strong>Keywords:</strong>{" "}
          {photo.keywords}
        </p>

        <div style={styles.buttons}>
          <button
            onClick={() =>
              onMessage(photo.uploaderId)
            }
            style={styles.messageButton}
          >
            DM
          </button>

          {isOwner && (
            <button
              onClick={() => onEdit(photo)}
              style={styles.editButton}
            >
              Edit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "white",
    borderRadius: "10px",
    border: "1px solid #ddd",
    overflow: "hidden",
  },

  imageBox: {
    height: "180px",
    background: "#e5e7eb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#666",
    fontWeight: "bold",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  content: {
    padding: "16px",
  },

  buttons: {
    display: "flex",
    gap: "10px",
    marginTop: "12px",
  },

  messageButton: {
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    background: "#2563eb",
    color: "white",
  },

  editButton: {
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    background: "#16a34a",
    color: "white",
  },
};

export default PhotoCard;