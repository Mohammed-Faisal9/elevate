import { useState } from "react";
import InnerHero from "../components/InnerHero";
import { motion } from "framer-motion";
import PricingDetails from "../components/pricing/PricingDetails";
import Features from "../components/pricing/Features";
import Faq from "../components/pricing/Faq";
import CtaPricing from "../components/pricing/CtaPricing";

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState("monthly");

  return (
    <div>
      <InnerHero
        badge="Pricing"
        title="Choose Your"
        gradientText="Perfect Plan"
        description="Flexible pricing designed to scale with your business. Start free, upgrade as you grow."
      >
        <motion.div
          className="inline-flex items-center gap-4 p-2 bg-white/10 backdrop-blur-lg rounded-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button
            onClick={() => setBillingCycle("monthly")}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              billingCycle === "monthly"
                ? "bg-white text-purple-600 shadow-lg"
                : "text-white hover:text-purple-300"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle("annual")}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              billingCycle === "annual"
                ? "bg-white text-purple-600 shadow-lg"
                : "text-white hover:text-purple-300"
            }`}
          >
            Annual
            <span className="ml-2 px-2 py-1 bg-green-500 text-white text-xs rounded-full">
              Save 17%
            </span>
          </button>
        </motion.div>
      </InnerHero>
      <PricingDetails billingCycle={billingCycle} />
      <Features />
      <Faq />
      <CtaPricing />
    </div>
  );
}
