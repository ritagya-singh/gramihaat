export default function ServicesPage() {
  const services = [
    {
      title: "Agriculture Services",
      description:
        "Helping farmers with modern agricultural solutions, advisory services and market access.",
    },
    {
      title: "Financial Inclusion",
      description:
        "Providing access to banking, insurance, loans and financial literacy.",
    },
    {
      title: "Digital Services",
      description:
        "Offering digital documentation, online applications and technology support.",
    },
    {
      title: "Government Schemes",
      description:
        "Helping citizens discover and apply for government welfare schemes.",
    },
    {
      title: "Skill Development",
      description:
        "Training youth and entrepreneurs for employment and business opportunities.",
    },
    {
      title: "Rural Commerce",
      description:
        "Connecting rural products and businesses with larger markets.",
    },
  ];

  return (
    <main className="max-w-7xl mx-auto px-6 py-24">

      <div className="text-center mb-16">

        <h1 className="text-5xl font-bold">
          Our Services
        </h1>

        <p className="mt-4 text-gray-600">
          Empowering rural communities through
          innovative and accessible services.
        </p>

      </div>

      <div className="grid md:grid-cols-2 gap-8">

        {services.map((service) => (
          <div
            key={service.title}
            className="
              border
              rounded-2xl
              p-8
              bg-white
              shadow-sm
              hover:shadow-xl
              transition
            "
          >
            <h2 className="text-2xl font-semibold mb-4">
              {service.title}
            </h2>

            <p className="text-gray-600">
              {service.description}
            </p>

            <button
              className="
                mt-6
                bg-green-700
                text-white
                px-5
                py-2
                rounded-lg
              "
            >
              Learn More
            </button>

          </div>
        ))}

      </div>

    </main>
  );
}