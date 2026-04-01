import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react"

const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      content: "hello@yourbrand.com",
      subtext: "We'll respond within 24 hours",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+1 (555) 123-4567",
      subtext: "Mon-Fri from 8am to 6pm",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      content: "123 Innovation Street",
      subtext: "San Francisco, CA 94103",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Clock,
      title: "Working Hours",
      content: "Monday - Friday",
      subtext: "8:00 AM - 6:00 PM PST",
      color: "from-green-500 to-emerald-500"
    }
  ];

export default function ContactInfo() {
  return (
    <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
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
                    className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow h-full"
                    whileHover={{ y: -5 }}
                  >
                    <motion.div
                      className={`inline-flex p-3 rounded-xl bg-linear-to-br ${info.color} mb-4`}
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {info.title}
                    </h3>
                    <p className="text-slate-900 font-medium mb-1">
                      {info.content}
                    </p>
                    <p className="text-sm text-slate-600">
                      {info.subtext}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
  )
}
