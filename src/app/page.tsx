import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Stylist from "@/components/Stylist";
import Reviews from "@/components/Reviews";
import InstagramFeed from "@/components/Instagram";
import Location from "@/components/Location";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Stylist />
        <Reviews />
        <InstagramFeed />
        <Location />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
