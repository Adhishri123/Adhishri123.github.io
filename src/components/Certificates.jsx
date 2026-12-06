import { motion } from "framer-motion";
import { certificates } from "../data/index.js";

const base = import.meta.env.BASE_URL;

export default function Certificates() {
  return (
    <section id="certificates" className="flex flex-col items-center py-20 px-6 relative z-[20]">
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 pb-10">
        Certificates
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1100px] w-full">
        {certificates.map((c, i) => (
          <motion.a
            key={c.title}
            href={`${base}${c.file}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open certificate: ${c.title}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            whileHover={{ y: -6 }}
            className="block overflow-hidden rounded-lg border border-[#2A0E61] bg-[#0300145e] backdrop-blur-sm shadow-lg hover:border-[#7042f8]"
          >
            <img
              src={`${base}${c.image}`}
              alt={`${c.title} certificate`}
              loading="lazy"
              className="w-full h-48 object-cover object-top bg-white"
            />
            <div className="p-4 flex flex-col gap-1">
              <h2 className="text-xl font-semibold text-white">{c.title}</h2>
              <p className="text-purple-200 text-sm">{c.issuer}</p>
              <p className="text-gray-300 text-sm">{c.detail}</p>
              <p className="text-gray-400 text-xs mt-1">{c.date}</p>
              <span className="text-cyan-300 text-sm mt-3">View certificate &rarr;</span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
