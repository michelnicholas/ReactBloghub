// STEP 1: IMPORTS
// Import useState for mobile menu toggle
// (optional: import icons or use emoji)
import { useState } from "react";

// STEP 2: COMPONENT
function Header({ selectedCategory, onCategoryChange }) {
  // STATE
  // Create state for: mobileMenuOpen (boolean, starts as false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // FUNCTIONS
  // Function: toggleMobileMenu() - toggle mobileMenuOpen state
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  // Function: handleCategoryClick(category) - call onCategoryChange from props
  const handleCategoryClick = (category) => {
    onCategoryChange(category);
  };
  // RETURN JSX
  return (
    <header className="bg-white shadow-md">
      <div className="container flex justify-between items-center p-4">
        <button className="md:hidden font-bold pr-2" onClick={toggleMobileMenu}>
          Menu
        </button>
        {mobileMenuOpen && (
          <nav className="flex space-x-6 mr-auto ml-8 font-bold text-purple-800">
            <a href="#"> Home </a>
            <a href="#"> About </a>
            <a href="#"> Blog</a>
            <a href="#">Contact</a>
          </nav>
        )}
        <img
          className="w-12 h-12"
          src="National_Football_League_logo.svg"
          alt=""
        />
        <div className="font-bold text-xl ml-4">BlogHub</div>

        <nav className="hidden md:flex space-x-6 mr-auto ml-8 font-bold text-purple-800">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Blog</a>
          <a href="#">Contact</a>
        </nav>
        <select
          className="shadow-md rounded-md p-1 border border-gray-300 text-purple-900"
          name="categories"
          id=""
          onChange={handleCategoryClick}
          value={selectedCategory}
        >
          <option value="All">All</option>
          <option value="Technology">Technology</option>
          <option value="Design">Design</option>
          <option value="Business">Business</option>
        </select>

        {/* Navigation bar with:
            - Logo/site title on left (text or image) x
            - Desktop navigation links (centered or right): Home, About, Blog, Contact x
            - Mobile hamburger button (visible only on small screens with sm:hidden)
            - Mobile menu that shows/hides based on mobileMenuOpen state
            - Tailwind: bg-white, shadow-md, flex, justify-between, p-4, etc.
            - Add category filter buttons (All, Technology, Design, Business) */}
      </div>
    </header>
  );
}

export default Header;
