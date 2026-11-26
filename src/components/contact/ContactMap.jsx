
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d937.2714777445813!2d73.77051536958191!3d20.004908698837514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb9f542c6429%3A0x102b28264bf8e0b4!2sGold's%20Gym!5e0!3m2!1sen!2sin!4v1795673510845!5m2!1sen!2sin";

export default function ContactMap() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact-map"
      aria-label="Crunch & Crisp India LLP location map"
      className="relative w-full overflow-hidden bg-white"
    >
      <motion.div
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 25,
        }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative h-[320px] w-full sm:h-[400px] lg:h-[480px]"
      >
        <iframe
          src={MAP_EMBED_URL}
          title="Crunch & Crisp India LLP - Google Map"
          width="100%"
          height="100%"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      </motion.div>
    </section>
  );
}
