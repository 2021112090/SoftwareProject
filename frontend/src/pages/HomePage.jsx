import { useEffect, useState } from "react";
import Header from "../components/Header";
import UserList from "../components/UserList";
import PhotoCard from "../components/PhotoCard";
import { getUsers } from "../api/userApi";
import { getPhotos, searchPhotos, editPhoto } from "../api/photoApi";
import { sendMessage } from "../api/messageApi";

function HomePage() {
  const currentUserId = localStorage.getItem("userId") || "user123";

  const [keyword, setKeyword] = useState("");
  const [photos, setPhotos] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const userResult = await getUsers();
        setUsers(userResult.data.users);

        const currentUserId = localStorage.getItem("userId");
        const photoResult = await getPhotos(currentUserId);
        setPhotos(photoResult.data.photos);
      } catch (error) {
        console.error(error);
        alert("데이터를 불러오지 못했습니다.");
      }
    };

    loadData();
  }, []);

  const handleSearch = async () => {
    if (!keyword.trim()) {
      return;
    }

    try {
      const result = await searchPhotos(keyword);

      setPhotos(result.data.results);
    } catch (error) {
      console.error(error);
      alert("검색에 실패했습니다.");
    }
  };

  const handleReset = async () => {
    try {
      setKeyword("");

      const currentUserId =
        localStorage.getItem("userId");

      const result =
        await getPhotos(currentUserId);

      setPhotos(result.data.photos);
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = async (photo) => {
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

    try {
      const currentUserId = localStorage.getItem("userId");

      const result = await editPhoto(photo.photoId, currentUserId, {
        description: newDescription,
        keywords: newKeywords,
      });

      alert(result.message);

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
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message ||
          "사진 수정에 실패했습니다."
      );
    }
  };

  const handleMessage = async (receiverId) => {
    const text = prompt(
      `${receiverId}에게 보낼 메시지`
    );

    if (!text) return;

    try {
      const senderId =
        localStorage.getItem("userId");

      const result = await sendMessage(
        senderId,
        receiverId,
        text
      );

      alert(result.message);
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "메시지 전송 실패"
      );
    }
  };

  return (
    <>
      <Header />

      <main style={styles.container}>
        <UserList users={users} />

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
              <button onClick={handleSearch} style={styles.searchButton}>
                Search
              </button>
              <button onClick={handleReset} style={styles.resetButton}>
                Reset
              </button>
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