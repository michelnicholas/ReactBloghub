// STEP 1: COMPONENT
function Hero() {
  return (
    <section className="bg-gradient-to-r min-h-[300px] from-blue-600 to-purple-600 flex justify-center items-center flex-col py-20">
      <h1 className="text-5xl text-white">Welcome to BlogHub</h1>
      <p className="text-xl text-gray-100 mt-4">
        Your daily dose of sports news
      </p>
      <button className="bg-white hover:shadow-xl hover:scale-105 text-blue-600 font-bold p-4 m-4 rounded-lg hover">
        Learn More
      </button>
    </section>
  );
}
// RETURN JSX
// Large hero banner section with:
// - Background: gradient or image (use bg-gradient-to-r, from-blue-600, to-purple-600)
// - Centered content with flex, justify-center, items-center
// - Large heading (text-5xl or text-6xl, font-bold, text-white)
// - Subtitle (text-xl, text-gray-100)
// - Call-to-action button (bg-white, text-blue-600, font-bold, p-4, rounded-lg)
// - Height: min-h-[500px] or similar
// - Padding: py-20 or py-24

export default Hero;
