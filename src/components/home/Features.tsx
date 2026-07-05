import {
  ShieldCheck,
  Truck,
  Gem,
  Glasses,
} from "lucide-react";

const features = [
  {
    icon: Gem,
    title: "Premium Quality",
    text: "Handcrafted luxury eyewear.",
  },
  {
    icon: ShieldCheck,
    title: "2 Year Warranty",
    text: "Official warranty on every frame.",
  },
  {
    icon: Truck,
    title: "Fast Shipping",
    text: "Delivery across Egypt.",
  },
  {
    icon: Glasses,
    title: "UV400 Protection",
    text: "Premium lenses for daily comfort.",
  },
];

export default function Features() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-5">

        <div className="mb-12 text-center">

          <h2 className="text-4xl font-black text-[#264653]">
            Why JUST SEE?
          </h2>

          <p className="mt-4 text-gray-500">
            Everything you need in premium eyewear.
          </p>

        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border bg-[#F9F9F9] p-8 text-center transition hover:-translate-y-1 hover:shadow-xl"
              >

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#264653] text-white">
                  <Icon size={28} />
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-gray-500">
                  {item.text}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
