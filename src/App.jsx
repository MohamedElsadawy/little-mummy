import Hero from "./sections/Hero";
import Navbar from "./components/layout/Navbar";
import Topbar from "./components/layout/Topbar";
import Footer from "./components/layout/Footer";
import GamePlay from "./sections/GamePlay";
import BackgroundSection from "./components/common/BackgroundSection";
import { Toaster } from "react-hot-toast";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import SubscriptionForm from "./components/common/SubscriptionForm";
import SandstormBackground from "./components/common/SandstormBackground";
// import HeadLine from "./components/ui/HeadLine";
import Contact from "./sections/Contact";
import { useEffect } from "react";
import Header from "./components/layout/Header";
import CardsGallery from "./sections/CardsGallery";
import Slider from "./sections/Slider";
import BuyAt from "./sections/BuyAt";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
    },
  },
});

export default function App() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, []);
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      <div className="relative text-white">
        <div className="relative z-10">
          <SandstormBackground />

          <Header />
          <main>
            <Hero />
            <BackgroundSection id="buy" section={<BuyAt />} />
            <Slider />
            {/* <HeadLine>
            Dont unwarp the Mummy unless you ready for Secrets
            </HeadLine> 
            <BackgroundSection section={<GamePlay />} />
            <HeadLine>
            An easy to learn Party card game when you set traps for your friends
            </HeadLine> */}

            {/* <BackgroundSection id="subscribe" section={<SubscriptionForm />} /> */}
            {/* <CardsGallery /> */}
            <BackgroundSection id="contact" section={<Contact />} />
          </main>
          <Footer />
        </div>
        <Toaster
          position="top-center"
          gutter={12}
          containerStyle={{ margin: "8px" }}
          toastOptions={{
            success: {
              duration: 3000,
            },
            error: {
              duration: 5000,
            },
            style: {
              fontSize: "16px",
              maxWidth: "500px",
              padding: "16px 24px",
            },
          }}
        />
      </div>
    </QueryClientProvider>
  );
}
