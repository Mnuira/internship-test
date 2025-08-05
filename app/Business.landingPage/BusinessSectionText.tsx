import Image from "next/image";

export default function BusinessShowcase() {
  return (
    <section className="bg-[#050C1B] text-white py-20 px-6 md:px-20 text-center">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Built for <span className="text-blue-500">Businesses Like Yours</span>
      </h2>
      <p className="text-gray-400 max-w-2xl mx-auto mb-12">
        Bizvis is designed for any physical space where business is conducted. These venues are just a glimpse—official launch partners will be announced.
      </p>

      {/* Business Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {/* Card 1 */}
        <div className="bg-[#0C142C] rounded-xl overflow-hidden">
          <Image
            src="/frame1.png"
            alt="Taste District"
            width={300}
            height={200}
            className="w-full h-58 object-cover"
          />
        </div>

        {/* Card 2 */}
        <div className="bg-[#0C142C] rounded-xl overflow-hidden">
          <Image
            src="/fram2.png"
            alt="PulseFit"
            width={300}
            height={200}
            className="w-full h-58 object-cover"
          />
        </div>

        {/* Card 3 */}
        <div className="bg-[#0C142C] rounded-xl overflow-hidden">
          <Image
            src="/fram3.png"
            alt="Club Tempo"
            width={300}
            height={200}
            className="w-full h-58 object-cover"
          />
        </div>

        {/* Card 4 */}
        <div className="bg-[#0C142C] rounded-xl overflow-hidden">
          <Image
            src="/fram4.png"
            alt="StyleBay"
            width={300}
            height={200}
            className="w-full h-58 object-cover"
          />
        </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-8 gap-2">
        <span className="w-2 h-2 rounded-full bg-gray-500 opacity-60"></span>
        <span className="w-2 h-2 rounded-full bg-gray-500 opacity-60"></span>
        <span className="w-2 h-2 rounded-full bg-white"></span>
        <span className="w-2 h-2 rounded-full bg-gray-500 opacity-60"></span>
      </div>
    </section>
  );
}
