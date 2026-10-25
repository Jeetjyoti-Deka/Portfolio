/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, PROFILE } from "../lib/constants";
import { cn } from "@/lib/utils";

const MobileNav = ({ active }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink"
      >
        {open ? "Close" : "Menu"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 bg-paper border-t border-rule"
          >
            <ul className="page pt-6">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.route}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i }}
                  className="border-b border-rule"
                >
                  <a
                    href={link.route}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-baseline justify-between py-4 text-3xl font-semibold tracking-tight",
                      active === link.route.slice(1)
                        ? "text-accent"
                        : "text-ink",
                    )}
                  >
                    {link.label}
                    <span className="label">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="page mt-8 flex items-center justify-between">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-sm text-muted"
              >
                {PROFILE.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default MobileNav;
