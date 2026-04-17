import React from "react";
import PageHeader from "../component/PageHeader";
import Navbar from "../layout/Navbar";
import BlogPostsList from "../component/BlogPostsList";
import Footer from "../component/Footer";


const BlogPage: React.FC = () => {
  return (
    <>
        <Navbar />
        <PageHeader />
        <BlogPostsList />
        <Footer />
    </>
  );
};

export default BlogPage;