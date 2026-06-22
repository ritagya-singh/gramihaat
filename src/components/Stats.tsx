"use client";

import CountUp from "react-countup";
import { motion } from "framer-motion";
export default function Stats() {
  return (
    <section className="py-20 bg-green-700 text-white">

      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">

        <div>
          <motion.div
  initial={{
    opacity: 0,
    scale: 0.8
  }}
  whileInView={{
    opacity: 1,
    scale: 1
  }}
  viewport={{
    once: true
  }}
></motion.div>
          <h2 className="text-4xl font-bold">
            <CountUp end={500} duration={3} />+
          </h2>
          <p>Villages Connected</p>
        </div>

        <div>
          <h2 className="text-4xl font-bold">
            <CountUp end={10000} duration={3} />+
          </h2>
          <p>Citizens Served</p>
        </div>

        <div>
          <h2 className="text-4xl font-bold">
            <CountUp end={200} duration={3} />+
          </h2>
          <p>Entrepreneurs</p>
        </div>

        <div>
          <h2 className="text-4xl font-bold">
            <CountUp end={50} duration={3} />+
          </h2>
          <p>Partners</p>
        </div>

      </div>

    </section>
  );
}