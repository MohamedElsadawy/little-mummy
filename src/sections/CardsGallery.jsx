// src/components/CardsGallery.jsx

const cards = [
  {
    id: 1,
    title: "Normal Cards (60 cards): Numbers from 1 to 10",
    img: "/images/cards/toys-cards-04.png",
  },
  {
    id: 2,
    title: "Special Number Cards (10 cards)",
    img: "/images/cards/toys-cards-05.png",
  },
  {
    id: 3,
    title: "Special Cards – Non-numeric (40 cards)",
    img: "/images/cards/toys-cards-06.png",
  },
];

export default function CardsGallery() {
  return (
    <section className="w-full bg-white py-2 font-rockwell">
      <div className="mx-auto max-w-7xl px-4">
        {/* Title */}
        <h2 className="mb-8 text-center text-2xl font-bold text-black md:text-3xl">
          Types of Cards (110 Cards)
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.id}
              className="group overflow-hidden rounded-2xl
               border-[#f8bc3c] border-2 bg-white shadow-lg 
               transition hover:-translate-y-1 hover:shadow-2xl"
            >
              {/* Image wrapper */}
              <div className="relative md:aspect-[3/4] overflow-hidden">
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              {/* Caption */}
              <div className="p-2 text-center">
                <h3 className="text-xs md:text-xl font-semibold text-[#5b0f1b]">
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
        <div
          className="group overflow-hidden rounded-2xl mt-3
               border-[#5b0f1b] border-2 bg-white shadow-lg 
               transition hover:-translate-y-1 hover:shadow-2xl p-3"
        >
          <p className="text-black text-xs md:text-xl text-center w-full">
            A new card game inspired by ancient Egypt is coming soon. Sign up
            now to unlock 20% off on launch day
          </p>
        </div>
      </div>
    </section>
  );
}
