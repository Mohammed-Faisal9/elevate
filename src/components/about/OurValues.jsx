import { Heart, Lightbulb, Target, Users } from "lucide-react";
import { motion } from "motion/react";
import SectionHeader from "../SectionHeader";

const values = [
  {
    icon: Target,
    title: "Mission Driven",
    description:
      "We're committed to empowering businesses with innovative solutions that drive real results.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description:
      "Every decision we make is centered around delivering exceptional value to our customers.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We constantly push boundaries and embrace new technologies to stay ahead of the curve.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "We believe in the power of teamwork and building strong relationships with our partners.",
  },
];

export default function OurValues() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          name="Our Values"
          title="What We Stand For"
          description="Our core values guide everything we do"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={index}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <motion.div
                  className="p-8 bg-linear-to-br from-slate-50 to-purple-50 rounded-3xl hover:shadow-xl transition-shadow"
                  whileHover={{ y: -5 }}
                >
                  <motion.div
                    className="inline-flex p-3 rounded-2xl bg-linear-to-br from-purple-600 to-pink-600 mb-6"
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
