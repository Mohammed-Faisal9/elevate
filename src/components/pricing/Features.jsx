import { Check } from "lucide-react";
import { motion } from "motion/react";

const features = [
  { title: "99.9% Uptime", description: "Reliable service you can count on" },
  { title: "SSL Security", description: "Bank-level encryption for your data" },
  {
    title: "Regular Updates",
    description: "New features and improvements monthly",
  },
  {
    title: "Easy Migration",
    description: "We'll help you move from any platform",
  },
  { title: "Data Export", description: "Your data, your way, anytime" },
  {
    title: "GDPR Compliant",
    description: "Full compliance with data regulations",
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm font-semibold mb-4">
            All Plans Include
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Everything You Need
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <motion.div
              key={index}
              className="p-6 bg-gradient-to-br from-slate-50 to-purple-50 rounded-2xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mb-4">
                <Check className="w-5 h-5 text-white" strokeWidth={3} />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-600 text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
