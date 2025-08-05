import Image from "next/image";

export default function Desktop2() {
  return (
    <div className="relative w-full h-[700px]">
      {/* Full Width Image */}
      <Image
        src="/main2.png"  // 🔹 apni image ka exact naam rakho
        alt="main 2"
        fill
        className="object-cover"
      />
    </div>
  );
}
