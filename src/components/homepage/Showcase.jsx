import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import Button from '../Button';

export default function Showcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* First Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
              Collaboration
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Work Together, <br />Achieve More
            </h2>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Empower your team with tools designed for seamless collaboration. Share ideas, track progress, and celebrate success together.
            </p>
            <ul className="space-y-4">
              {['Real-time sync', 'Smart notifications', 'Version history'].map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-center gap-3 text-slate-700"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <div className="w-6 h-6 rounded-full bg-linear-to-br from-blue-500 to-purple-500 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="font-medium">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src="showcase1.jpg"
                alt="Team Collaboration"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-linear-to-tr from-purple-600/20 to-transparent" />
            </motion.div>
            {/* Floating Element */}
            <motion.div
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-6 max-w-xs"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-linear-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-slate-900">250+ Projects</p>
                  <p className="text-sm text-slate-600">Completed successfully</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Second Row - Reversed */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src="/showcase2.jpg"
                alt="Product Design"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-linear-to-bl from-blue-600/20 to-transparent" />
            </motion.div>
          </motion.div>

          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm font-semibold mb-4">
              Innovation
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Design Meets <br />Technology
            </h2>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Experience the perfect blend of beautiful design and powerful functionality. Every detail is crafted with precision and purpose.
            </p>
            <Button>Learn More</Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
