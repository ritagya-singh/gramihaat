export default function EntrepreneurPage() {
  const benefits = [
    "Low Initial Investment",
    "Training & Support",
    "Digital Service Platform",
    "Recurring Income Opportunities",
    "Government Service Access",
    "Community Impact",
  ];

  const steps = [
    "Apply Online",
    "Verification",
    "Training & Onboarding",
    "Launch Your GramiHaat Center",
  ];
  <div className="grid md:grid-cols-4 gap-6"></div>

  const requirements = [
    "Minimum Age 18+",
    "Basic Computer Knowledge",
    "Smartphone or Laptop",
    "Internet Connection",
    "Commitment to Community Development",
  ];
  <ul>

  {requirements.map((item) => (
    <li key={item}>
      ✓ {item}
    </li>
  ))}

</ul>

  const faqs = [
    {
      question: "How much investment is required?",
      answer:
        "Investment depends on the services and infrastructure selected.",
    },
    {
      question: "Will I receive training?",
      answer:
        "Yes. GramiHaat provides complete onboarding, training and support.",
    },
    {
      question: "Can students apply?",
      answer: "Yes, eligible candidates above 18 years can apply.",
    },
    {
      question: "Do I need prior business experience?",
      answer:
        "No. We provide guidance and support throughout the journey.",
    },
  ];

  return (
    <main className="max-w-7xl mx-auto px-6 py-24">
      {/* Hero Section */}
      <section className="text-center mb-24">
        <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full">
          Entrepreneur Program
        </span>

        <h1 className="text-5xl md:text-6xl font-bold mt-8">
          Become a GramiHaat Entrepreneur
        </h1>

        <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
          Start your own GramiHaat center and bring digital,
          financial and entrepreneurial opportunities to your
          community.
        </p>

        <button className="mt-8 bg-green-700 text-white px-8 py-4 rounded-xl hover:bg-green-800 transition">
          Apply Now
        </button>
      </section>

      {/* Benefits */}
      <section className="mb-24">
        <h2 className="text-4xl font-bold text-center mb-12">
          Benefits of Joining
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit}
              className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition"
            >
              <h3 className="text-xl font-semibold">{benefit}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="mb-24">
        <h2 className="text-4xl font-bold text-center mb-12">
          How It Works
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={step}
              className="bg-green-50 p-8 rounded-3xl text-center"
            >
              <div className="w-12 h-12 bg-green-700 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                {index + 1}
              </div>

              <h3 className="font-semibold">{step}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Requirements */}
      <section className="mb-24">
        <h2 className="text-4xl font-bold text-center mb-12">
          Requirements
        </h2>

        <div className="max-w-3xl mx-auto bg-white p-10 rounded-3xl shadow-lg">
          <ul className="space-y-4">
            {requirements.map((item) => (
              <li key={item} className="text-lg">
                ✓ {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Registration Form */}
      <section className="mb-24">
        <h2 className="text-4xl font-bold text-center mb-12">
          Register Now
        </h2>

        <form className="max-w-4xl mx-auto bg-white p-10 rounded-3xl shadow-lg grid gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="border p-4 rounded-xl"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="border p-4 rounded-xl"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="border p-4 rounded-xl"
          />

          <input
            type="text"
            placeholder="State"
            className="border p-4 rounded-xl"
          />

          <input
            type="text"
            placeholder="District"
            className="border p-4 rounded-xl"
          />

          <input
            type="text"
            placeholder="Village"
            className="border p-4 rounded-xl"
          />

          <input
            type="text"
            placeholder="Education"
            className="border p-4 rounded-xl"
          />

          <input
            type="text"
            placeholder="Current Occupation"
            className="border p-4 rounded-xl"
          />

          <textarea
            rows={5}
            placeholder="Why do you want to join GramiHaat?"
            className="border p-4 rounded-xl"
          />

          <button
            type="submit"
            className="bg-green-700 text-white py-4 rounded-xl hover:bg-green-800 transition"
          >
            Submit Application
          </button>
        </form>
      </section>

      {/* FAQs */}
      <section className="mb-24">
        <h2 className="text-4xl font-bold text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="max-w-4xl mx-auto space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="bg-white p-8 rounded-2xl shadow"
            >
              <h3 className="text-xl font-semibold mb-3">
                {faq.question}
              </h3>

              <p className="text-gray-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-700 text-white rounded-3xl py-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold">
          Ready to Make an Impact?
        </h2>

        <p className="mt-6 text-xl">
          Join the GramiHaat movement and empower your
          community through technology and entrepreneurship.
        </p>

        <button className="mt-8 bg-white text-green-700 px-8 py-4 rounded-xl font-semibold">
          Start Your Journey
        </button>
      </section>
    </main>
  );
}