import { motion } from "motion/react";
import SectionHeader from "../SectionHeader";

const team = [
  {
    name: "Alex Thompson",
    role: "CEO & Founder",
    image:
      "/avatar.jpg",
  },
  {
    name: "Sarah Chen",
    role: "CTO",
    image:
      "/avatar1.jpg",
  },
  {
    name: "Marcus Johnson",
    role: "Head of Design",
    image:
      "/avatar2.jpg",
  },
  {
    name: "Emily Rodriguez",
    role: "VP of Engineering",
    image:
      "/avatar3.jpg",
  },
];

export default function Team() {
  return (
    <section className="py-20 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          name="Leadership"
          title="Meet Our Team"
          description="The passionate people behind our success"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              className="group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div
                className="text-center"
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative mb-6 inline-block">
                  <motion.img
                    src={member.image}
                    alt={member.name}
                    className="w-48 h-48 rounded-2xl object-cover shadow-lg"
                    whileHover={{ scale: 1.05 }}
                  />
                  <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-slate-600">{member.role}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
