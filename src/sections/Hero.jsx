import HeroSlider from "../components/ui/HeroSlider";
import HeroVideo from "../components/ui/HeroVideo";
import HeroYoutube from "../components/ui/HeroYoutube";

export default function Hero() {
  // return <HeroSlider />;
  return (
    <>
      <h1 className="text-center bg-white font-stretch-100% text-3xl text-stone-800 font-bold py-4">
        HOW TO PLAY !
      </h1>
      {/* <HeroVideo /> */}
      <HeroYoutube />
    </>
  );
}
