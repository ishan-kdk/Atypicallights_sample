import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-content">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="hero-label"
        >
          PHOTOGRAPHY · VISUAL JOURNAL
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Atypical
          <br />
          <span>Lights.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="hero-description"
        >
          Finding beauty in the unexpected.
          <br />
          Capturing the world one frame at a time.
        </motion.p>

        <a href="#gallery" className="hero-button">
          EXPLORE THE COLLECTION
          <ArrowUpRight size={18} />
        </a>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=90"
          alt="Mountain landscape at sunrise"
        />

        <div className="hero-image-overlay"></div>

        <div className="hero-image-caption">
          <span>LANDSCAPE / NATURE</span>
          <span>01 — 08</span>
        </div>
      </div>

      <div className="hero-bottom">
        <span>AN OBSERVATION OF LIGHT & LIFE</span>
        <a href="#gallery">
          SCROLL TO DISCOVER <ArrowDown size={15} />
        </a>
      </div>

    </section>
  );
}