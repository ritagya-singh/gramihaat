export default function Testimonials() {
  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto text-center px-6">

        <h2 className="text-4xl font-bold mb-12">
          Success Stories
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-6 rounded-xl shadow">
            <p>
              "GramiHaat helped me grow my village business."
            </p>
            <h4 className="font-semibold mt-4">
              Rural Entrepreneur
            </h4>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p>
              "Accessing government schemes became easier."
            </p>
            <h4 className="font-semibold mt-4">
              Farmer
            </h4>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p>
              "Digital services transformed our community."
            </p>
            <h4 className="font-semibold mt-4">
              Village Leader
            </h4>
          </div>

        </div>

      </div>
    </section>
  );
}