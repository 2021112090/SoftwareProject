import { useState } from "react";
import Header from "../components/Header";
import UserList from "../components/UserList";
import PhotoCard from "../components/PhotoCard";

const dummyUsers = [
  { userId: "user123", email: "user123@example.com" },
  { userId: "user456", email: "user456@example.com" },
  { userId: "user789", email: "user789@example.com" },
];

const dummyPhotos = [
  {
    photoId: 1,
    uploaderId: "user456",
    filePath: "/static/uploads/img1.jpg",
    description: "My cute cat",
    keywords: "cat, pet",
  },
  {
    photoId: 2,
    uploaderId: "user123",
    filePath: "/static/uploads/img2.jpg",
    description: "Beautiful sunset",
    keywords: "sunset, travel",
  },
];

function HomePage() {
  const currentUserId = localStorage.getItem("userId") || "user123";
  const [keyword, setKeyword] = useState("");
  const [photos, setPhotos] = useState(dummyPhotos);

  const handleSearch = () => {
    const result = dummyPhotos.filter((photo) =>
      photo.keywords.toLowerCase().includes(keyword.toLowerCase())
    );
    setPhotos(result);
  };

  const handleReset = () => {
    setKeyword("");
    setPhotos(dummyPhotos);
  };

  const handleEdit = (photo) => {
    const newDescription = prompt(
        "새 Description",
        photo.description
    );

    if (newDescription === null) return;

    const newKeywords = prompt(
        "새 Keywords",
        photo.keywords
    );

    if (newKeywords === null) return;

    setPhotos(
        photos.map((p) =>
        p.photoId === photo.photoId
            ? {
                ...p,
                description: newDescription,
                keywords: newKeywords,
            }
            : p
        )
    );

    alert("Photo Updated");
    };

    const handleMessage = (receiverId) => {
    const text = prompt(`${receiverId}에게 보낼 메시지`);

    if (!text) return;

    alert(`DM 전송\n수신자: ${receiverId}\n내용: ${text}`);
    };

  return (
    <>
      <Header />

      <main style={styles.container}>
        <UserList users={dummyUsers} />

        <section style={styles.gallerySection}>
          <div style={styles.topArea}>
            <h2>Photos</h2>

            <div style={styles.searchArea}>
              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search by keyword"
                style={styles.searchInput}
              />
              <button onClick={handleSearch} style={styles.searchButton}>Search</button>
              <button onClick={handleReset} style={styles.resetButton}>Reset</button>
            </div>
          </div>

          <div style={styles.photoGrid}>
            {photos.map((photo) => (
              <PhotoCard
                key={photo.photoId}
                photo={photo}
                currentUserId={currentUserId}
                onEdit={handleEdit}
                onMessage={handleMessage}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

const styles = {
  container: {
    padding: "30px 40px",
    display: "grid",
    gridTemplateColumns: "280px 1fr",
    gap: "24px",
  },
  gallerySection: {
    minWidth: 0,
  },
  topArea: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  searchArea: {
    display: "flex",
    gap: "8px",
  },
  searchInput: {
    padding: "10px",
    width: "220px",
  },
  searchButton: {
    padding: "10px 14px",
    border: "none",
    borderRadius: "6px",
    background: "#2563eb",
    color: "white",
  },
  resetButton: {
    padding: "10px 14px",
    border: "none",
    borderRadius: "6px",
    background: "#6b7280",
    color: "white",
  },
  photoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "20px",
  },
};

export default HomePage;