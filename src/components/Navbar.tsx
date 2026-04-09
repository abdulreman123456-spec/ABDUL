import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = ["ہوم پیج", "مینوں", "مردانہ کلیکشن", "کیٹیگریز", "رابطہ"];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        {/* Icons right side */}
        <div className="flex items-center gap-4">
          <button className="text-foreground hover:text-primary transition-colors">
            <span className="material-symbols-outlined">shopping_cart</span>
          </button>
          <button className="text-foreground hover:text-primary transition-colors">
            <span className="material-symbols-outlined">local_shipping</span>
          </button>
          <button className="text-foreground hover:text-primary transition-colors">
            <span className="material-symbols-outlined">person</span>
          </button>
        </div>

        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-secondary rounded-lg px-3 py-1.5">
          <span className="material-symbols-outlined text-muted-foreground text-lg">search</span>
          <input
            type="text"
            placeholder="تلاش کریں..."
            className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-32 font-urdu"
          />
        </div>

        {/* Nav links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link}>
              <a href="#" className="text-sm font-urdu text-muted-foreground hover:text-primary transition-colors">
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          className="lg:hidden text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="material-symbols-outlined">{menuOpen ? "close" : "menu"}</span>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-background border-b border-border overflow-hidden"
          >
            <ul className="flex flex-col items-center gap-4 py-6">
              {navLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-base font-urdu text-muted-foreground hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
