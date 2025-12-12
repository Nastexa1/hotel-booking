import video from "../assets/img/855139-hd_1920_1080_30fps.mp4"
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";
import Rooms from "./Rooms";
import Services from "./Services";
function Home() {
  return <>
    <section className="relative w-full h-[90vh] overflow-hidden flex items-center justify-center">

      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={video}type="video/mp4" />
      </video>

      {/* Overlay madow */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Text Center */}
      <div className="relative z-10 max-w-2xl mx-auto text-center px-6">
        <h1 className="text-4xl md:text-5xl font-semibold text-white mb-6 leading-tight">
          Live in Luxury & Comfort <br />
          <span className="text-indigo-400">LunaVista Hotel</span>
        </h1>

        <p className="text-gray-200 text-lg md:text-xl mb-8">
          Enjoy modern rooms, premium service, and world-class hospitality.
        </p>

        <div className="flex justify-center gap-4">
          <button className="px-8 py-3 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-all">
            Book Now
          </button>

          <button className="px-8 py-3 bg-white/20 border border-white text-white rounded-full hover:bg-white/30 transition-all">
            Explore Rooms
          </button>
        </div>
      </div>

    </section>
    <About/>
    <Rooms/>
    <Services/>
    <Contact/>
    <Footer/>
    </>
  
}

export default Home;
