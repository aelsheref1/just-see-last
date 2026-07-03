import Button from "@/src/components/ui/Button";
import Container from "@/src/components/layout/Container";

export default function Hero() {
  return (
    <section className="bg-[#F8F5F0] py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-[#2A4C51]/10 px-4 py-2 text-sm font-medium text-[#2A4C51]">
              Premium Eyewear
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-tight text-[#2A4C51] lg:text-7xl">
              SEE THE WORLD
              <br />
              DIFFERENTLY
            </h1>

            <p className="mt-6 max-w-lg text-lg text-gray-600">
              Discover premium eyewear designed with exceptional craftsmanship,
              comfort, and timeless style.
            </p>

            <div className="mt-10">
              <Button>Shop Collection</Button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="flex h-[450px] w-[450px] items-center justify-center rounded-[40px] bg-[#EDE8DF] text-8xl font-bold text-[#2A4C51] shadow-xl">
              JS
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
