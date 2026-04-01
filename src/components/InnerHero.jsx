import { motion } from "framer-motion";

export default function InnerHero({
  image,
  badge,
  title,
  description,
  gradientText,
  children,
}) {
  return (
    <section className="relative pt-32 pb-20 bg-linear-to-br from-purple-900 via-slate-900 to-slate-900 overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        {image && (
          <img
            src={image}
            alt="Background"
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* badge */}
          <motion.span
            className="inline-block px-4 py-2 rounded-full bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 text-purple-200 text-sm font-semibold mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {badge}
          </motion.span>
          {/* title */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            {title}
            <br />
            {/* gradient text */}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-400">
              {gradientText}
            </span>
          </h1>
          {/* description */}
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            {description}
          </p>

          {children}
        </motion.div>
      </div>
    </section>
  );
}
