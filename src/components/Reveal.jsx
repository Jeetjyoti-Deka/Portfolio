/* eslint-disable react/prop-types */
import { motion } from "framer-motion";

// Quiet entrance: a short rise + fade, once, when the element scrolls in.
const Reveal = ({ children, delay = 0, as = "div", className }) => {
  const Component = motion[as];
  return (
    <Component
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Component>
  );
};
export default Reveal;
