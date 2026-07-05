export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F8F5EF] p-8">
      <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow">

        <h1 className="mb-8 text-4xl font-black text-[#264653]">
          About Just See
        </h1>

        <p className="mb-6 text-lg leading-8 text-gray-700">
          Just See is an eyewear store dedicated to providing premium medical
          glasses, sunglasses, and contact lenses with modern designs,
          excellent quality, and competitive prices.
        </p>

        <p className="mb-6 text-lg leading-8 text-gray-700">
          Our mission is to help every customer find the perfect vision solution
          while enjoying a smooth and secure online shopping experience.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border p-6">
            <h2 className="mb-3 text-xl font-bold text-[#264653]">
              Quality
            </h2>

            <p>
              Carefully selected products from trusted brands.
            </p>
          </div>

          <div className="rounded-2xl border p-6">
            <h2 className="mb-3 text-xl font-bold text-[#264653]">
              Fast Delivery
            </h2>

            <p>
              Reliable shipping across Egypt.
            </p>
          </div>

          <div className="rounded-2xl border p-6">
            <h2 className="mb-3 text-xl font-bold text-[#264653]">
              Customer Support
            </h2>

            <p>
              We are always ready to help you before and after your purchase.
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}
