import { BrowserRouter, Routes, Route } from "react-router-dom";
import GoogleSignup from "./Components/Auth/GoogleSignup";
import AuthCallback from "./Components/Auth/AuthCallback";
import MainLayout from "./Components/Layout/MainLayout";
import CreatePostPage from "./Pages/CreatePostPage";
import PostsPage from "./Pages/PostsPage";
import SectionPlaceholderPage from "./Pages/SectionPlaceholderPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<GoogleSignup />} />
        <Route path="/auth/callback" element={<AuthCallback />} />

        {/* Authenticated portal layout */}
        <Route element={<MainLayout />}>
          <Route path="/posts" element={<PostsPage />} />
          <Route path="/posts/create" element={<CreatePostPage />} />
          <Route
            path="/communities"
            element={
              <SectionPlaceholderPage
                title="Communities"
                description="Explore your departments, clubs, and student societies."
              />
            }
          />
          <Route
            path="/events"
            element={
              <SectionPlaceholderPage
                title="Events"
                description="Upcoming workshops, hackathons, and campus schedules."
              />
            }
          />
          <Route
            path="/timetable"
            element={
              <SectionPlaceholderPage
                title="Timetable"
                description="Your weekly classes, tutorials, and lab slots."
              />
            }
          />
          <Route
            path="/profile"
            element={
              <SectionPlaceholderPage
                title="Profile"
                description="Manage your student details and community roles."
              />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
