import { Check, X, Star, Sparkles, Zap, Crown } from "lucide-react";
import { motion } from "framer-motion";
import { useRef } from "react";
import PricingCard from "./PricingCard";

const plans = [
  {
    name: "Starter",
    icon: Sparkles,
    description: "Perfect for individuals and small teams getting started",
    monthlyPrice: 0,
    annualPrice: 0,
    color: "from-blue-500 to-cyan-500",
    features: [
      { text: "Up to 5 projects", included: true },
      { text: "Basic analytics", included: true },
      { text: "Community support", included: true },
      { text: "1GB storage", included: true },
      { text: "Advanced features", included: false },
      { text: "Priority support", included: false },
      { text: "Custom integrations", included: false },
    ],
    popular: false,
  },
  {
    name: "Professional",
    icon: Zap,
    description: "For growing teams that need more power and flexibility",
    monthlyPrice: 29,
    annualPrice: 290,
    color: "from-purple-500 to-pink-500",
    features: [
      { text: "Unlimited projects", included: true },
      { text: "Advanced analytics", included: true },
      { text: "Priority support", included: true },
      { text: "50GB storage", included: true },
      { text: "Advanced features", included: true },
      { text: "API access", included: true },
      { text: "Custom integrations", included: false },
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    icon: Crown,
    description: "For large organizations with advanced needs",
    monthlyPrice: 99,
    annualPrice: 990,
    color: "from-orange-500 to-red-500",
    features: [
      { text: "Unlimited everything", included: true },
      { text: "Custom analytics", included: true },
      { text: "24/7 dedicated support", included: true },
      { text: "Unlimited storage", included: true },
      { text: "All advanced features", included: true },
      { text: "Full API access", included: true },
      { text: "Custom integrations", included: true },
    ],
    popular: false,
  },
];

export default function PricingDetails({ billingCycle }) {
  const ref = useRef(null);
  

  return (
    <section ref={ref} className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <PricingCard
              key={index}
              plan={plan}
              index={index}
              billingCycle={billingCycle}
              ref={ref}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
