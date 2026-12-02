function Subscribe() {
  return (
    <section className="bg-green-700 py-12 text-center text-white">
      <h2 className="text-2xl font-bold">Stay Updated</h2>
      <p className="mt-2">Subscribe to our newsletter for the latest news</p>
      <div className="mt-4 flex justify-center gap-2">
        <input
          type="email"
          placeholder="Enter your email"
          className="px-4 py-2 rounded-lg w-64 text-black"
        />
        <button className="bg-white text-green-700 font-semibold px-4 py-2 rounded-lg hover:bg-gray-100">
          Subscribe
        </button>
      </div>
    </section>
  );
}

export default Subscribe;
