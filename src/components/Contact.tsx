import Link from "next/link";

export default function Contact() {
  return (
    <section className="py-24 bg-green-700 text-white">

      <div className="max-w-4xl mx-auto text-center px-6">

        <h2 className="text-4xl font-bold">
          Ready to Transform Rural India?
        </h2>

        <p className="mt-6">
          Connect with us and become part of the
          GramiHaat ecosystem.
        </p>

        <Link href="/contact">

          <button
            className="
              mt-8
              bg-white
              text-green-700
              px-8
              py-4
              rounded-xl
            "
          >
            Contact Us
          </button>

        </Link>

      </div>

    </section>
  );
}