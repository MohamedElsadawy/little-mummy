export default function HeroYoutube() {
  // const videoId = "1E1lKaBW4KQ";
  const videoId = "xtBYyk8d-WE";

  return (
    <section className="relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}?
          autoplay=1&mute=0&controls=0&loop=1&playlist=${videoId}&playsinline=1&rel=0`}
          title="YouTube video player"
          frameBorder="0"
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </section>
  );
}
