export default function Benefits() {
  const benefits = [
    "Trusted Rural Network",
    "Digital Infrastructure",
    "Entrepreneur Support",
    "Government Partnerships",
    "Scalable Growth Model",
    "Social Impact Focus",
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Why Choose GramiHaat
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((item) => (
            <div
              key={item}
              className="bg-white p-6 rounded-xl shadow"
            >
              {item}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}