import { Routes, Route, Navigate } from "react-router-dom";

import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import HomePage from "./pages/HomePage";
import UploadPage from "./pages/UploadPage";
import InboxPage from "./pages/InboxPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/signin" />} />

      <Route path="/signin" element={<SignInPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/home" element={<HomePage />} />

      <Route path="/upload" element={<UploadPage />} />
      <Route path="/inbox" element={<InboxPage />} />
    </Routes>
  );
}

export default App;