import { motion } from 'framer-motion';

interface HairlineRuleProps {
  className?: string;
}

export function HairlineRule({ className = '' }: HairlineRuleProps) {
  return (
    <motion.div
      className={`hairline-rule ${className}`.trim()}
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    />
  );
}
