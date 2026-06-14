import { useState } from "react";
import Header from "../components/Header";

function UploadPage() {
  const [file, setFile] = useState(null);
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");

  const handleSubmit = () => {
    if (!file) {
      alert("Please select an image.");
      return;
    }

    console.log({
      file,
      description,
      keywords,
    });

    alert("Upload Success (Dummy)");
  };

  return (
    <>
      <Header />

      <div style={styles.container}>
        <div style={styles.card}>
          <h1>Upload Photo</h1>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={styles.textarea}
          />

          <input
            type="text"
            placeholder="Keywords (cat, pet, animal)"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            style={styles.input}
          />

          <button
            onClick={handleSubmit}
            style={styles.button}
          >
            Upload
          </button>
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    paddingTop: "60px",
  },

  card: {
    width: "600px",
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    border: "1px solid #ddd",
  },

  textarea: {
    width: "100%",
    height: "120px",
    marginTop: "20px",
    padding: "10px",
  },

  input: {
    width: "100%",
    marginTop: "20px",
    padding: "12px",
  },

  button: {
    marginTop: "20px",
    width: "100%",
    padding: "12px",
    background: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "6px",
  },
};

export default UploadPage;