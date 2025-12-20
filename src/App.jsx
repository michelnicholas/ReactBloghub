// STEP 1: IMPORTS
// Import useState, useEffect from react
// Import Header component
// Import Hero component
// Import FeaturedPost component
// Import BlogGrid component
// Import Footer component
import { useState } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import FeaturedPost from "../components/FeaturedPost";
import BlogGrid from "../components/BlogGrid";
import Footer from "../components/Footer";
import samplePosts from "./data/samplePosts";

// STEP 2: MAIN APP COMPONENT
function App() {
  const [posts, _setPosts] = useState(samplePosts);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };
  

  const handleLike = (postId) => {
    const updatedPosts = posts.map((post) => {
      if (post.id === postId) {
        return { ...post, liked: !post.liked };
      }
      return post;
    });
    _setPosts(updatedPosts);
  };

  const filteredPosts =
    selectedCategory === "All"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  return (
    <div>
      <Header
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
      />
      <Hero />
      <FeaturedPost post={posts[0]} onLike={handleLike} />
      <BlogGrid posts={filteredPosts} onLike={handleLike} />
      <Footer />
    </div>
  );
}

// STATE
// Create state for: posts (array of blog posts), selectedCategory (filter by category)
// EFFECT HOOK
// On component mount, initialize posts data (or fetch from API)
// Dependency: empty array (runs once)
// SAMPLE DATA
// Create an array of blog post objects with:
// - id, title, date, author, category, excerpt, image, likes (for useState practice)
// FUNCTIONS
// Function: handleLikePost(id) - toggle like status for a post
// Function: handleCategoryFilter(category) - filter posts by category
// RETURN JSX
// Render all components in order:
// 1. Header component (pass selectedCategory and onCategoryChange)
// 2. Hero component
// 3. FeaturedPost component (pass the most recent post)
// 4. BlogGrid component (pass filtered posts and handleLikePost)
// 5. Footer component

export default App;
