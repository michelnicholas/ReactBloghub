// STEP 1: COMPONENT

function Footer({ selectedCategory, onCategoryChange }) {
  // STATE

  const handleCategoryClick = (e) => {
    onCategoryChange(e.target.value);
  };

  return (
    <>
      <div className="bg-gray-900 text-white py-12">
        <div className="grid grid-cols-4 gap-8 px-8">
          {/* Column 1: About */}
          <div>
            <h2 className="text-lg font-bold mb-4">About</h2>
            <p className="text-gray-400 text-sm">Description here</p>
          </div>

          {/* Column 2: Navigation Links */}
          <nav>
            <h2 className="text-lg font-bold mb-4">Quick Links</h2>
            <div className="space-y-2">
              <a href="#" className="block text-gray-400 hover:text-white">
                Home
              </a>
              <a href="#" className="block text-gray-400 hover:text-white">
                About
              </a>
              <a href="#" className="block text-gray-400 hover:text-white">
                Blog
              </a>
              <a href="#" className="block text-gray-400 hover:text-white">
                Contact
              </a>
            </div>
          </nav>

          {/* Column 3: Categories */}
          <div className="mx-auto -ml-10 ">
            <h2 className="text-lg font-bold mb-4 ">Categories</h2>
            <select
              className="w-full shadow-md rounded-md p-2 border border-gray-300 text-gray-400"
              name="categories"
              onChange={handleCategoryClick}
              value={selectedCategory}
            >
              <option value="All">All</option>
              <option value="Technology">Technology</option>
              <option value="Design">Design</option>
              <option value="Business">Business</option>
            </select>
          </div>

          {/* Column 4: Newsletter */}
          <div className="-mr-4 translate-x-[-30px]">
            <h2 className="text-lg font-bold mb-4">Newsletter</h2>
            <input
              type="text"
              placeholder="Your Email Here"
              className="w-full bg-white text-purple-800 shadow-lg rounded-sm p-2"
            />
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-8 pt-8 border-t border-gray-700">
          <h2 className="text-gray-400 text-sm text-center">
            Copyright @ Michel Nicholas
          </h2>
        </div>
      </div>
    </>
  );
}

export default Footer;
