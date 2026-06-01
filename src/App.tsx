import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { HelmetProvider } from "react-helmet-async";
import { QueryClientProvider } from "@tanstack/react-query";
import BlogPage from "./pages/blog";
import LoginPage from "./pages/login";
import RegisterPage from "./pages/register";
import PostPage from "./pages/post";
import HomePage from "./pages/home";
import AboutMePage from "./pages/about-me";
import MePage from "./pages/me";
import CreatePost from "./pages/create-post";
import NotFoundPage from "./pages/404";
import EditPost from "./pages/edit-post";
import queryClient from "./utils/queryClient";
import ComplaintsPage from "./pages/complaints";
import ModerationPage from "./pages/moderation";
import ArtistsPage from "./pages/artists";
import ArtistProfilePage from "./pages/artist";
import BookingsPage from "./pages/bookings";
import AiChatWidget from "./components/ai-chat/AiChatWidget";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 2800,
            className:
              "!rounded-xl !border !border-border/40 !bg-surface !text-text !shadow-lg dark:!border-border-dark/50 dark:!bg-surface-dark dark:!text-text-light",
          }}
        />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/about" element={<AboutMePage />} />
            <Route path="/me" element={<MePage />} />
            <Route path="/artists" element={<ArtistsPage />} />
            <Route path="/artist/:id" element={<ArtistProfilePage />} />
            <Route path="/bookings" element={<BookingsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/post/:slug" element={<PostPage />} />
            <Route path="/post/create" element={<CreatePost />} />
            <Route path="/post/edit/:slug" element={<EditPost />} />
            <Route path="/complaints" element={<ComplaintsPage />} />
            <Route path="/moderation" element={<ModerationPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <AiChatWidget />
        </BrowserRouter>
      </HelmetProvider>
    </QueryClientProvider>
  );
}

export default App;
