export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F8F5EF] p-8">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow">

        <h1 className="mb-8 text-4xl font-black text-[#264653]">
          Contact Us
        </h1>

        <div className="space-y-6 text-lg">

          <div>
            <h2 className="font-bold">📍 Address</h2>
            <p>
              183 El Tahrir Street, Bab El Louk, Cairo, Egypt
            </p>
          </div>

          <div>
            <h2 className="font-bold">📞 Phone</h2>
            <p>01558822577</p>
            <p>0227950393</p>
          </div>

          <div>
            <h2 className="font-bold">📧 Email</h2>
            <p>info@corner-optical.com</p>
          </div>

          <div>
            <h2 className="font-bold">🕒 Working Hours</h2>
            <p>Every day: 10:00 AM - 10:00 PM</p>
          </div>

        </div>

      </div>
    </main>
  );
}
