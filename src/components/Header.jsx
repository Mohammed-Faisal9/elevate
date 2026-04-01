import { motion, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  const navigate = useNavigate();

  // Create a motion-enhanced NavLink component
  const MotionNavLink = motion(NavLink);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  const navItems = [
    { label: "Home", page: "/" },
    { label: "About", page: "/about" },
    { label: "Pricing", page: "/pricing" },
    { label: "Contact", page: "/contact" },
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/80 backdrop-blur-lg shadow-lg" : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.button
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">E</span>
            </div>
            <span
              className={`text-xl font-bold ${isScrolled ? "text-slate-900" : "text-white"}`}
            >
              <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-600 to-pink-600">
                Elevate
              </span>
            </span>
          </motion.button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, index) => (
              <MotionNavLink
                to={item.page}
                key={index}
                className={({ isActive }) =>
                  `font-medium transition-colors cursor-pointer ${
                  isActive
                    ? isScrolled
                      ? 'text-purple-600'
                      : 'text-purple-300'
                    : isScrolled
                    ? 'text-slate-700 hover:text-purple-600'
                    : 'text-white hover:text-purple-300'
                }`
                }
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                {item.label}
              </MotionNavLink>
            ))}
            <motion.button
              onClick={() => navigate("/signup")}
              className="px-6 py-2.5 bg-linear-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold shadow-lg hover:shadow-purple-500/50 transition-shadow cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className={`md:hidden p-2 rounded-lg ${
              isScrolled ? "text-slate-900" : "text-white"
            }`}
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.95 }}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className="md:hidden overflow-hidden bg-white/95 backdrop-blur-lg"
        initial={false}
        animate={{ height: isOpen ? "auto" : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="px-4 py-6 space-y-4">
          {navItems.map((item, index) => (
            <MotionNavLink
              to={item.page}
              key={index}
              onClick={() => {
                setIsOpen(false);
              }}
              className={`block w-full text-left font-medium hover:text-purple-600 transition-colors py-2 
                // currentPage === item.page ? 'text-purple-600' : 'text-slate-700'}
`}
              initial={{ opacity: 0, x: -20 }}
              animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              {item.label}
            </MotionNavLink>
          ))}
          <motion.button
            onClick={() => {
              navigate("/signup");
              setIsOpen(false);
            }}
            className="w-full px-6 py-3 bg-linear-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
          </motion.button>
        </div>
      </motion.div>
    </motion.nav>
  );
}
