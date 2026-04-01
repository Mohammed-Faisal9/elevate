import { Check, Star, X } from "lucide-react";
import { useInView, motion } from "motion/react";

export default function PricingCard({ plan, index, billingCycle,ref }) {
  const Icon = plan.icon;

  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const getSavings = (plan) => {
    if (billingCycle === "annual" && plan.monthlyPrice > 0) {
      const monthlyCost = plan.monthlyPrice * 12;
      const annualCost = plan.annualPrice;
      const savings = Math.round(
        ((monthlyCost - annualCost) / monthlyCost) * 100,
      );
      return savings;
    }
    return 0;
  };

  const getPrice = (plan) =>
    billingCycle === "monthly" ? plan.monthlyPrice : plan.annualPrice;

  const price = getPrice(plan);
  const savings = getSavings(plan);

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      {/* Popular Badge */}
      {plan.popular && (
        <motion.div
          className="absolute -top-4 left-1/2 -translate-x-1/2 z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={
            isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
          }
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="px-4 py-2 bg-linear-to-r from-purple-600 to-pink-600 text-white text-sm font-bold rounded-full shadow-lg flex items-center gap-2">
            <Star className="w-4 h-4 fill-current" />
            Most Popular
          </div>
        </motion.div>
      )}

      <motion.div
        className={`relative p-8 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow h-full ${
          plan.popular ? "ring-2 ring-purple-500" : ""
        }`}
        whileHover={{ y: -10, scale: plan.popular ? 1.05 : 1.02 }}
        transition={{ duration: 0.3 }}
      >
        {/* Icon */}
        <motion.div
          className={`inline-flex p-3 rounded-2xl bg-linear-to-br ${plan.color} mb-6`}
          whileHover={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.5 }}
        >
          <Icon className="w-8 h-8 text-white" />
        </motion.div>

        {/* Plan Name */}
        <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
        <p className="text-slate-600 mb-6">{plan.description}</p>

        {/* Price */}
        <div className="mb-6">
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold text-slate-900">${price}</span>
            <span className="text-slate-600">
              /{billingCycle === "monthly" ? "month" : "year"}
            </span>
          </div>
          {savings > 0 && (
            <motion.p
              className="text-sm text-green-600 font-semibold mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Save {savings}% with annual billing
            </motion.p>
          )}
        </div>

        {/* CTA Button */}
        <motion.button
          className={`w-full py-4 rounded-full font-semibold mb-8 ${
            plan.popular
              ? "bg-linear-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30"
              : "bg-slate-100 text-slate-900 hover:bg-slate-200"
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {price === 0 ? "Get Started Free" : "Start Free Trial"}
        </motion.button>

        {/* Features */}
        <div className="space-y-4">
          {plan.features.map((feature, featureIndex) => (
            <motion.div
              key={featureIndex}
              className="flex items-start gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{
                duration: 0.4,
                delay: 0.7 + featureIndex * 0.05,
              }}
            >
              {feature.included ? (
                <div className="w-5 h-5 rounded-full bg-linear-to-br from-green-400 to-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </div>
              ) : (
                <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3 h-3 text-slate-400" strokeWidth={2} />
                </div>
              )}
              <span
                className={
                  feature.included ? "text-slate-700" : "text-slate-400"
                }
              >
                {feature.text}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
