export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">

      <header className="bg-black text-white p-6">
        <h1 className="text-4xl font-bold text-center">
          TRUST DRIVE AUTO GROUP
        </h1>
        <p className="text-center mt-2">
          Premium Vehicles • Trusted Service • Best Deals
        </p>
      </header>

      <section className="max-w-6xl mx-auto p-8 text-center">

        <h2 className="text-3xl font-bold mb-4">
          Welcome to Trust Drive Auto Group
        </h2>

        <p className="text-lg text-gray-700">
          We offer quality vehicles at competitive prices with financing available and excellent customer service.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold mb-2">Quality Vehicles</h3>
            <p>Browse our wide selection of reliable new and used vehicles.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold mb-2">Easy Financing</h3>
            <p>Flexible financing options to fit your budget.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold mb-2">Trusted Service</h3>
            <p>Customer satisfaction is our top priority.</p>
          </div>

        </div>

        <div className="mt-12 bg-white p-6 rounded-xl shadow-lg text-left">

          <h2 className="text-2xl font-bold text-center mb-2">
            NEW ARRIVAL
          </h2>

          <img
            src="/images/tacoma.webp"
            alt="2026 Toyota Tacoma TRD Off-Road"
            className="w-full max-w-md mx-auto rounded-lg shadow-lg mb-6"
          />

          <h3 className="text-xl font-semibold text-center mb-4">
            2026 TOYOTA TACOMA TRD OFF-ROAD
          </h3>

          <p className="text-gray-700 text-center mb-4">
            Conquer every road with confidence and style.
          </p>

          <ul className="list-disc pl-6 text-gray-700 space-y-1">
            <li>2.4L Turbocharged Power</li>
            <li>4WD Capability</li>
            <li>TRD Off-Road Suspension</li>
            <li>Multi-Terrain Select & Crawl Control</li>
            <li>Premium Interior & Advanced Technology</li>
            <li>Built for Adventure. Ready for Anything.</li>
          </ul>

          <div className="text-center mt-6">
            <p className="text-lg font-bold text-red-600">
              Regular Price: $58,000
            </p>

            <p className="text-xl font-bold text-green-600">
              PROMO PRICE: 25% OFF!
            </p>

            <p className="text-gray-700 mt-2">
              Flexible Payment Plans Available
            </p>
          </div>

          <div className="text-center mt-6">
            <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800">
              DM Now for Details
            </button>
          </div>

        </div>

        <button className="mt-10 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          View Inventory
        </button>

        {/* CONTACT SECTION */}
        <div className="mt-12 bg-white p-6 rounded-xl shadow-lg text-center">

          <h2 className="text-2xl font-bold mb-4">
            Contact Us
          </h2>

          <p className="text-gray-700 mb-2">
            📞 Phone: +1 (346) 565-2068
          </p>

          <p className="text-gray-700 mb-2">
            📧 Email: tylerhingeleton1134@outlook.com
          </p>

          <p className="text-gray-700 mb-2">
            📍 Location: Available for inquiries
          </p>

          <p className="text-gray-700 mt-4">
            Contact us anytime for pricing, availability, and test drive bookings.
          </p>

          <div className="mt-6 flex flex-col gap-3 items-center">

            <a
              href="tel:+13465652068"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Call Now
            </a>

            <a
              href="mailto:tylerhingeleton1134@outlook.com"
              className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900"
            >
              Send Email
            </a>

            <a
              href="https://wa.me/13465652068"
              target="_blank"
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
            >
              Chat on WhatsApp
            </a>

          </div>

        </div>

      </section>

      <footer className="bg-black text-white text-center p-6 mt-12">
        <p>Your trusted partner for quality vehicles.</p>
        <p className="mt-2">
          ©️ 2026 TRUST DRIVE AUTO GROUP. All Rights Reserved.
        </p>
      </footer>

    </main>
  );
}