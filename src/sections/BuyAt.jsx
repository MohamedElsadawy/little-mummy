export default function BuyAt() {
  return (
    <section className="w-full py-16">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-stone-800">
          Buy at
        </h2>

        <div className="flex flex-col md:flex-row justify-center gap-6">
          {/* Amazon */}
          <a
            href="https://a.co/d/0eLh5EmA"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center px-8 py-3 rounded-xl
            bg-black transition hover:scale-105 hover:shadow-xl"
          >
            <img
              src="/amazon.png"
              alt="Amazon"
              className="md:h-auto h-10 md:w-30 w-20 "
            />
          </a>

          {/* TikTok */}
          <a
            href="https://www.tiktok.com/t/ZP9d7AjUKreqM-AWima/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl
            bg-black text-white text-lg transition hover:scale-105 hover:shadow-xl"
          >
            <img src="/tiktok-shop.png" alt="TikTok" className="w-6 h-6" />
            <p className="font-bold">
              TikTok <span className="font-semibold">Shop</span>
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
