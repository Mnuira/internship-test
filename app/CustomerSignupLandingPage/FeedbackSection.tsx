import Image from "next/image";

const testimonials = [
  {
    name: "Chris D.",
    image: "/g1.jpg",
    text: `I hate when I get to the gym and it’s packed. Being able to check the crowd before I leave the house? That’s next level!`,
  },
  {
    name: "Lauren K.",
    image: "/g2.jpg",
    text: `Honestly, this app sounds like exactly what I’ve been needing. No more random guesses - just real info, when I need it.`,
  },
  {
    name: "Ryan S.",
    image: "/g3.jpg",
    text: `I’m always deciding where to eat last minute. Being able to check if it’s packed or chill in real time? Total game-changer.`,
  },
];

export default function FeedbackSection() {
  return (
    <section className="bg-[#0a122f] py-16 px-6 md:px-12 lg:px-24 text-white relative overflow-hidden">
      {/* Background grid lines */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Heading */}
      <div className="relative text-center z-10 mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold">
          Exciting Feedback <span className="text-green-500">About the Concept</span>
        </h2>
        <p className="text-gray-300 max-w-xl mx-auto mt-3">
          Genuine comments from early supporters sharing their thoughts on what's coming.
        </p>
      </div>

      {/* Cards */}
      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 z-10 max-w-6xl mx-auto">
        {testimonials.map((t, i) => (
  <div
    key={i}
    className="bg-gradient-to-br from-[#5356b5] to-[#3367ff] rounded-2xl p-8 flex h-full min-h-[220px] shadow-lg"
  >
    {/* Left column: profile pic + line + name */}
   <div className="flex flex-col items-start mr-6 min-w-[100px]">
  <div className="w-[64px] h-[64px] rounded-full overflow-hidden border-2 border-white">
    <Image
      src={t.image}
      alt={t.name}
      width={64}
      height={64}
      className="w-full h-full object-cover"
    />
  </div>
  <hr className="w-12 border-white/30 my-3" />
  <p className="font-semibold">{t.name}</p>
</div>

    {/* Right column: text */}
    <div className="flex-1">
      <div className="text-5xl leading-none mb-2 select-none">“</div>
      <p className="text-sm leading-relaxed">{t.text}</p>
    </div>
  </div>
))}

      </div>

      {/* Dots */}
      <div className="flex justify-center gap-3 mt-10 z-10 relative">
        <span className="w-3 h-3 rounded-full bg-white opacity-50" />
        <span className="w-3 h-3 rounded-full bg-blue-500" />
        <span className="w-3 h-3 rounded-full bg-white opacity-50" />
        <span className="w-3 h-3 rounded-full bg-white opacity-50" />
      </div>
    </section>
  );
}
