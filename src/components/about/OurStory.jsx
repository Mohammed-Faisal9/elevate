import { Award } from "lucide-react";
import { useInView, motion } from "motion/react";
import { useRef } from "react";

export default function OurStory() {
    const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-20 md:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm font-semibold mb-6">
                Our Story
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                From Idea to Innovation
              </h2>
              <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
                <p>
                  Founded in 2018, we started with a simple vision: to make powerful technology accessible to everyone. What began as a small team working out of a garage has grown into a global company serving thousands of customers worldwide.
                </p>
                <p>
                  Our journey has been driven by a relentless focus on innovation, quality, and customer satisfaction. Every product we build, every feature we ship, is designed with our users in mind.
                </p>
                <p>
                  Today, we're proud to be at the forefront of digital transformation, helping businesses of all sizes achieve their goals and reach new heights.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/story.jpg"
                  alt="Our Team"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-purple-600/20 to-transparent" />
              </div>

              <motion.div
                className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-2xl p-6 max-w-xs"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-linear-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Award Winner</p>
                    <p className="text-sm text-slate-600">Best Innovation 2024</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
  )
}
