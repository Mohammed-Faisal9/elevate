// import { motion } from 'motion/react';
import { useInView, motion } from 'motion/react';
import { useRef } from 'react';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO at TechCorp",
      content: "This platform has revolutionized how we work. The intuitive design and powerful features make it indispensable for our team.",
      avatar: "/avatar1.jpg"
    },
    {
      name: "Michael Chen",
      role: "Product Manager",
      content: "The best investment we've made this year. Our productivity has increased by 300% since we started using this solution.",
      avatar: "/avatar2.jpg"
    },
    {
      name: "Emily Rodriguez",
      role: "Designer at Creative Co",
      content: "Beautiful, functional, and reliable. It's everything we needed and more. The attention to detail is outstanding.",
      avatar: "/avatar3.jpg"
    }
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 bg-linear-to-br from-purple-900 via-slate-900 to-slate-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <img
          src="/image1.jpg"
          alt="Pattern"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Animated Gradient Orbs */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="inline-block px-4 py-2 rounded-full bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 text-purple-200 text-sm font-semibold mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.5 }}
          >
            Testimonials
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Loved by Thousands
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            See what our customers have to say about their experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="group"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <motion.div
                className="relative p-8 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10 shadow-2xl h-full"
                whileHover={{ y: -10, boxShadow: "0 25px 50px rgba(0, 0, 0, 0.5)" }}
                transition={{ duration: 0.3 }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                      transition={{ duration: 0.3, delay: 0.5 + index * 0.15 + i * 0.05 }}
                    >
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    </motion.div>
                  ))}
                </div>

                {/* Content */}
                <p className="text-slate-200 text-lg mb-8 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <motion.div
                    className="relative"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover ring-2 ring-purple-500/50"
                    />
                    <div className="absolute inset-0 rounded-full bg-linear-to-br from-purple-500/20 to-pink-500/20" />
                  </motion.div>
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-slate-400">{testimonial.role}</p>
                  </div>
                </div>

                {/* Decorative Quote */}
                <div className="absolute top-6 right-6 text-6xl text-white/5 font-serif">"</div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
