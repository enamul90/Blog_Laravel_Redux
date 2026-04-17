import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Page/Home";
import BlogPage from "./Page/BlogPage";
import SingleBlogPage from "./Page/SingleBlogPage";


const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/about" element={<BlogPage />} />
        <Route path="/contact" element={<BlogPage />} />
        <Route path="/blog-details/:id" element={< SingleBlogPage />} />
      </Routes>
    </Router>
  );
};

export default App;
