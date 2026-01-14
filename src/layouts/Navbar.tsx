import { BrowserRouter, Link } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import { Button } from "../components/ui/button";
import Home from "../pages/Home";
import About from "../pages/About";
import Posts from "../pages/Posts";
import PostDetail from "../pages/PostDetail";

export default function Navbar() {
  return (
    // React Router
    <BrowserRouter>
      <div className="w-full flex justify-center gap-4 p-4 mb-5">
        {/* Home */}
        <Button asChild variant="outline">
          <Link to="/">Home</Link>
        </Button>

        {/* About */}
        <Button asChild variant="outline">
          <Link to="/about">About</Link>
        </Button>

        {/* Posts */}
        <Button asChild variant="outline">
          <Link to="/posts">Posts</Link>
        </Button>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        {/* Nested Route */}
        <Route path="/posts/" element={<Posts />}>
          {/* Dynamic Route */}
          <Route path=":postId" element={<PostDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
