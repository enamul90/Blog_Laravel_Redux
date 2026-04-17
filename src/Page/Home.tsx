import React from "react";
import Navbar from "../layout/Navbar";
import HeroSlider from "../component/HeroSlider";
import FeaturedPosts from "../component/FeaturedPosts";
import CategoriesSection from "../component/CategoriesSection";
import TopWriters from "../component/TopWriters";
import TagsSection from "../component/TagsSection";
import NewsletterSection from '../component/NewsletterSection';
import SocialSection from "../component/SocialSection";
import Footer from "../component/Footer";

const Home: React.FC = () => {
  return (
    <>
      <Navbar />
      <HeroSlider />
      <FeaturedPosts />
      <CategoriesSection />
      <TopWriters />
      <TagsSection />
      <NewsletterSection />
      <SocialSection />
      <Footer />
    </>
  );
};

export default Home;
