import ButtonGradient from "./assets/svg/ButtonGradient";
import button from "./components/button";
import Header from "./components/Header";
import Lightfall from "./components/Lightfall";
import Navbar from "./components/Navbar";
const App = () => {
  return (
    
    <div className="relative w-full h-screen overflow-hidden">
    <div className="absolute inset-0 w-full h-full -z-10">
    <Lightfall
      colors={['#d7b444', '#ea1313', '#d60404']}
       backgroundColor="#c01b1b"
    speed={0.5}
    streakCount={2}
    streakWidth={1}
    streakLength={1}
    glow={1}
    density={0.6}
    twinkle={1}
    zoom={3}
    backgroundGlow={0.5}
    opacity={1}
    mouseInteraction
    mouseStrength={0.5}
    mouseRadius={1}
    color1="#d7b444"
    color2="#ea1313"
    color3="#d60404"
/>
</div>
  <Navbar/>
  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center">
        
        <h1 className="
    text-8xl
    font-black
    bg-gradient-to-b
    from-yellow-200
    via-orange-400
    to-red-600
    bg-clip-text
    text-transparent
    drop-shadow-[0_0_30px_rgba(255,120,0,0.8)]
  ">
          LAKSHAYA 5.0
        </h1>
        


        <p className="mt-6 text-xl text-gray-200 max-w-2xl">
          IIT Indore's Premier Sports Festival
        </p>

        <button className="mt-8 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-bold transition">
          Register Now
        </button>
      </div>


  <ButtonGradient />
</div>

  );
}
export default App ;