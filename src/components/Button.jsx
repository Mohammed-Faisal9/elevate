import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Button({ to, children, className = "", ...props }) {
  const navigate = useNavigate();

  return (
    <motion.button
      onClick={() => (to ? navigate(to) : null)}
      className={`px-8 py-4 bg-linear-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold shadow-2xl shadow-purple-500/50 cursor-pointer ${className}`}
      whileHover={{
        scale: 1.05,
        boxShadow: "0 20px 40px rgba(168, 85, 247, 0.4)",
      }}
      whileTap={{ scale: 0.95 }}
        {...props}
    >
      {children}
    </motion.button>
  );
}
