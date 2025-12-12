// STEP 1: COMPONENT
function FeaturedPost({ post, onLike }) {
  return (
    <main className="container max-w-2xl mx-auto my-12">
      <img
        src={post.image}
        alt=""
        className="rounded-t-lg w-full h-96 object-cover"
      />
      <div className="text-3xl font-bold flex justify-center py-2">
        {post.title}
      </div>
      <div className="p-8 bg-white rounded-b-lg shadow-lg flex justify-center">
        {post.date}
      </div>

      <button className="block mx-auto bg-blue-600 text-white p-3 rounded-lg hover:shadow-xl hover:scale-105 ">
        Read More
      </button>
      <button
        onClick={() => onLike(post.id)}
        className="block mx-auto text-3xl hover:shadow-xl"
      >
        ❤️
      </button>
    </main>
  );
}
// This component receives a post object as prop
// RETURN JSX
// A large card featuring the latest blog post with:
// - Container: max-w-2xl, mx-auto, my-12
// - Image section: rounded-t-lg, w-full, h-96, object-cover
// - Content section: p-8, bg-white, rounded-b-lg, shadow-lg
// - Title: text-3xl, font-bold
// - Meta info: date, author (text-gray-600, text-sm)
// - Excerpt: text-lg, text-gray-700, my-4
// - Like button: onClick={() => onLike(post.id)}, show heart icon or ❤️
// - "Read More" button: bg-blue-600, text-white, p-3, rounded-lg
// - Hover effects: hover:shadow-xl, hover:scale-105

export default FeaturedPost;
