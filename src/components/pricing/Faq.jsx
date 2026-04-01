import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: 'What makes Elevate different from other platforms?',
    answer:
      'Elevate combines cutting-edge technology with an intuitive user experience. Our platform is built with scalability in mind, ensuring that as your business grows, our tools grow with you. We offer personalized support, advanced analytics, and seamless integrations that set us apart from the competition.',
  },
  {
    question: 'How quickly can I get started with Elevate?',
    answer:
      'You can get started in minutes! Our streamlined onboarding process guides you through account setup, team configuration, and initial customization. Most users are up and running within 10-15 minutes, and our support team is available 24/7 to help if needed.',
  },
  {
    question: 'What kind of support do you offer?',
    answer:
      'We provide comprehensive support through multiple channels including 24/7 live chat, email support, detailed documentation, video tutorials, and dedicated account managers for Enterprise customers. Our average response time is under 2 hours, and we maintain a 98% customer satisfaction rating.',
  },
  {
    question: 'Can I upgrade or downgrade my plan at any time?',
    answer:
      'Absolutely! You have complete flexibility to change your plan at any time. Upgrades take effect immediately, and if you downgrade, the changes will apply at the start of your next billing cycle. We prorate all charges, so you only pay for what you use.',
  },
  {
    question: 'Is my data secure with Elevate?',
    answer:
      'Security is our top priority. We use bank-level encryption (AES-256) for data at rest and TLS 1.3 for data in transit. Our infrastructure is SOC 2 Type II certified, GDPR compliant, and we perform regular third-party security audits. Your data is backed up daily across multiple geographic locations.',
  },
  {
    question: 'Do you offer custom integrations?',
    answer:
      'Yes! We offer a robust API and webhooks for custom integrations, plus pre-built connections to over 100 popular tools. Enterprise customers can work with our integration team to build custom connectors specific to their workflow and tech stack.',
  },
  {
    question: 'What happens if I need to cancel my subscription?',
    answer:
      'You can cancel anytime without penalties or hidden fees. Your account will remain active until the end of your current billing period, and you can export all your data at any time. We also offer the option to pause your account for up to 3 months if you need a temporary break.',
  },
  {
    question: 'Is there a limit on team members or users?',
    answer:
      'It depends on your plan. The Starter plan includes up to 5 team members, Professional supports up to 25, and Enterprise offers unlimited users. All plans include guest access for external collaborators, and you can easily add or remove team members as your needs change.',
  },
];

export default function Faq() {
    const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions? We've got answers. If you can't find what you're looking for, feel free to reach out to our support team.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white/50 backdrop-blur-sm rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-200"
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full px-6 py-5 flex items-start justify-between gap-4 text-left hover:bg-white/80 transition-colors duration-200"
              >
                <span className="text-base md:text-lg font-semibold text-gray-900 flex-1">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="shrink-0 mt-1"
                >
                  <ChevronDown className="w-5 h-5 text-purple-600" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-linear-to-r from-purple-600 to-pink-600 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Still have questions?
            </h3>
            <p className="text-lg mb-6 text-purple-100">
              Our support team is here to help you every step of the way.
            </p>
            <button className="px-8 py-3 bg-white text-purple-600 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              Contact Support
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
