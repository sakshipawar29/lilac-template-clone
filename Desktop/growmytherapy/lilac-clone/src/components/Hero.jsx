import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen grid grid-cols-2 items-center px-24 pt-32">

      {/* IMAGE */}
      <div>
        <div className="relative w-[680px] h-[1000px] rounded-t-[340px] overflow-hidden">
          <Image
            src="/flowers.jpg"
            alt="Flowers"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* TEXT */}
      <div className="max-w-xl">
        <h1 className="text-[64px] leading-[1.05] mb-8">
          Live your life <br /> in full bloom
        </h1>

        <p className="text-[16px] mb-10">
          Therapy for Adults in Minneapolis, MN.
        </p>

        <button className="border border-[#1f3b1f] px-10 py-3 text-[12px] tracking-widest hover:bg-[#1f3b1f] hover:text-white transition">
          CONNECT WITH ME →
        </button>
      </div>

    </section>
  );
}


