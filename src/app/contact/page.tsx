export default function ContactPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-24">

      <div className="text-center mb-16">

        <h1 className="text-5xl font-bold">
          Contact Us
        </h1>

        <p className="mt-4 text-gray-600">
          We'd love to hear from you. Reach out to us for
          partnerships, support, or business opportunities.
        </p>

      </div>

      <div className="grid lg:grid-cols-2 gap-12">

        {/* Left Side */}

        <div>

          <h2 className="text-2xl font-semibold mb-6">
            Get In Touch
          </h2>

          <div className="space-y-4">

            <p>
              📧 info@gramihaat.com
            </p>

            <p>
              📞 +91 XXXXX XXXXX
            </p>

            <p>
              📍 India
            </p>

          </div>

        </div>

        {/* Right Side */}

        <form className="space-y-4">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full border p-4 rounded-xl"
          />

          <textarea
            rows={6}
            placeholder="Your Message"
            className="w-full border p-4 rounded-xl"
          />

          <button
            className="
              bg-green-700
              text-white
              px-6
              py-3
              rounded-xl
            "
          >
            Send Message
          </button>

        </form>

      </div>

    </main>
  );
}