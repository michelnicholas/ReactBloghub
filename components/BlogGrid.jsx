// STEP 1: COMPONENT
function BlogGrid({ posts, onLike }) {



  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 py-12">
      {posts.map((post) => (
        <div key={post.id} className="bg-white rounded-lg shadow-lg p-4">
          <img src={post.image} alt={post.title} />
          <h2 className="flex justify-center text-xl font-bold">
            {post.title}
          </h2>
          <p className="flex justify-center text-gray-700 text-sm px-4">
            {post.excerpt}
          </p>
          <button
            onClick={() => onLike(post.id)}
             className="block mx-auto text-red-500 hover:text-red-700"

          >
            ❤️
          </button>
         <p className="text-center text-sm">
  {post.liked ? "Liked" : "Not liked"}
</p>


          <button className="block mx-auto bg-blue-600 text-white p-3 rounded-lg hover:shadow-xl hover:scale-105 ">
            Read More
          </button>
        </div>
      ))}
    </div>
  );
}

// This component receives:
// - posts: array of filtered blog posts
// - onLike: function to handle liking a post
// RETURN JSX
// Grid container with:
// - Tailwind grid: grid, grid-cols-1, md:grid-cols-2, lg:grid-cols-3
// - Gap between cards: gap-6
// - Padding: px-4, py-12
// - Max width: max-w-6xl, mx-auto
// Map through posts and create a card for each:
// - Image: h-48, w-full, object-cover, rounded-t-lg
// - Title: text-xl, font-bold, p-4
// - Date & Author: text-gray-600, text-sm, px-4
// - Category badge: bg-blue-100, text-blue-800, text-xs, rounded-full, px-3, py-1
// - Excerpt: text-gray-700, px-4, py-2
// - Like button: text-red-500, hover:text-red-700
// - "Read More" link: text-blue-600, hover:underline
// - Hover effects: shadow-lg, transform, hover:scale-105, duration-300

export default BlogGrid;
