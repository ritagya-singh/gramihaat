"use client";

import { motion } from "framer-motion";
import {
  Tractor,
  Landmark,
  Laptop,
  GraduationCap,
  ShoppingBag,
  FileText,
  ArrowRight,
} from "lucide-react";

import { services } from "@/data/services";
{
  services.map((service) => (
    <div key={service.id}>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </div>
  ));
}

export default function Services() {
  return (
    <section className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            Our Services
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Empowering rural communities through
            technology, finance, training and commerce.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="
                group
                bg-white
                border
                rounded-3xl
                p-8
                hover:shadow-2xl
                hover:border-green-600
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >

              <div className="
                w-16
                h-16
                rounded-2xl
                bg-green-100
                flex
                items-center
                justify-center
                mb-6
              ">

                <service.icon
                  className="text-green-700"
                  size={32}
                />

              </div>

              <h3 className="text-2xl font-semibold mb-4">
                {service.title}
              </h3>

              <p className="text-gray-600 mb-6">
                {service.description}
              </p>

              <button
                className="
                  flex
                  items-center
                  gap-2
                  text-green-700
                  font-medium
                "
              >
                Learn More

                <ArrowRight
                  size={18}
                  className="
                    group-hover:translate-x-1
                    transition
                  "
                />
              </button>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}