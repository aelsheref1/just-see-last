import Image from "next/image";
import Container from "@/src/components/layout/Container";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-[#F8F5EF] to-white">
      <Container>

        <div className="grid items-center gap-10 py-16 lg:grid-cols-2">

          <div>

            <span className="rounded-full bg-[#264653]/10 px-4 py-2 text-sm font-semibold text-[#264653]">
              JUST SEE • NEW COLLECTION
            </span>

            <h1 className="mt-8 text-5xl font-black leading-tight text-[#264653] md:text-7xl">
              Premium
              <br />
              Eyewear
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
              Discover handcrafted frames designed with elegance,
              comfort and timeless style.
            </p>

            <div className="mt-10 flex gap-4">

              <button className="rounded-full bg-[#264653] px-8 py-4 font-semibold text-white transition hover:bg-[#1f3d42]">
                Shop Now
              </button>

              <button className="rounded-full border border-[#264653] px-8 py-4 font-semibold text-[#264653]">
                Learn More
              </button>

            </div>

          </div>

          <div className="relative">

            <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2A9D8F]/10 blur-3xl" />

            <Image
              src="/products/1.jpg"
              alt="JUST SEE"
              width={700}
              height={700}
              priority
              className="relative mx-auto object-contain"
            />

          </div>

        </div>

      </Container>
    </section>
  );
}
