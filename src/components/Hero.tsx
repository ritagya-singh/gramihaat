"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-green-50 to-white">

      <div className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
              Empowering Rural India
            </span>

            <h1 className="text-5xl lg:text-7xl font-bold mt-6 leading-tight">

              Empowering Rural India Through

              <span className="text-green-700 block">
                Digital Innovation
              </span>

            </h1>

            <p className="text-gray-600 text-xl mt-8">

              Connecting villages, entrepreneurs,
              farmers and businesses through one
              powerful digital ecosystem.

            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <button className="bg-green-700 text-white px-8 py-4 rounded-xl hover:bg-green-800 transition">

                Become Partner

              </button>

              <button className="border border-green-700 px-8 py-4 rounded-xl hover:bg-green-50 transition">

                Explore Services

              </button>

            </div>

            {/* Stats */}

            <div className="flex gap-10 mt-14">

              <div>
                <h3 className="text-3xl font-bold text-green-700">
                  500+
                </h3>
                <p>Villages</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-green-700">
                  10K+
                </h3>
                <p>Citizens</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-green-700">
                  200+
                </h3>
                <p>Entrepreneurs</p>
              </div>

            </div>

          </motion.div>

          {/* Right Side */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <Image
              src="/images/hero/hero-banner.jpg"
              alt="GramiHaat Hero"
              width={700}
              height={700}
              className="rounded-3xl shadow-2xl"
            />

          </motion.div>

        </div>

      </div>

    </section>
  );
}