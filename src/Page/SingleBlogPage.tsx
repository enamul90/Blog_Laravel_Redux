import React from "react";
import Navbar from "../layout/Navbar";
import SingleBlogHeader from "../component/SingleBlogHeader";
import Footer from "../component/Footer";
import BlogContent from "../component/BlogContent";


const SingleBlogPage: React.FC = () => {
  return (
    <>
        <Navbar />
        <SingleBlogHeader/>
        <BlogContent />
        <Footer />
    </>
  );
};

export default SingleBlogPage;