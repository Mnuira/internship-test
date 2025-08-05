import Image from "next/image";

export default function SecondSection() {
  return (
    <div className="w-full flex justify-center items-center py-0 bg-gray-900">
      <div className="flex w-full h-[150px]">

        {/* Left Side - Light Black */}
        <div className="w-1/3 bg-black/5 brightness-5"></div>

        {/* Center Image */}
        <div className="w-1/3 brightness-15">
          <Image
            src="/img1.jpeg"
            alt="Preview 2"
            width={500}
            height={300}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Side - Light Black */}
        <div className="w-1/3 bg-black/5 brightness-5"></div>

      </div>
    </div>
  );
}
