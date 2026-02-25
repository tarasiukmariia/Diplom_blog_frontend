import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import BlogPage from "./pages/blog";
import LoginPage from "./pages/login";
import RegisterPage from "./pages/register";
import PostPage from "./pages/post";
import HomePage from "./pages/home";
import AboutMePage from "./pages/about-me";
import GalleryPage from "./pages/gallery";

function App() {
  return (
    <>
      <Toaster position="top-center" toastOptions={{ duration: 2000 }} />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/about" element={<AboutMePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/post/:slug" element={<PostPage />} />
          {/* <Route path="/admin" element={<AdminPage />} /> */}
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
