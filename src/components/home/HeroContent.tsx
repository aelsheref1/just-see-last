import Button from "@/src/components/ui/Button";

export default function HeroContent() {
  return (
    <div className="text-center lg:text-left">
      <span className="inline-block rounded-full bg-[#2A4C51]/10 px-4 py-2 text-sm font-semibold text-[#2A4C51]">
        Premium Eyewear
      </span>

      <h1 className="mt-6 text-4xl font-bold leading-tight text-[#2A4C51] sm:text-5xl lg:text-7xl">
        SEE THE
        <br />
        WORLD
        <br />
        DIFFERENTLY
      </h1>

      <p className="mt-6 text-base leading-7 text-gray-600 sm:text-lg">
        Luxury eyewear crafted for people who appreciate timeless design,
        exceptional comfort, and premium quality.
      </p>

      <div className="mt-8">
        <Button>Shop Collection</Button>
      </div>
    </div>
  );
}
