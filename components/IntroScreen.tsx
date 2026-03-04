import { motion } from "framer-motion";
import { ParticleBackground } from "./ParticleBackground";

type Props = { onStart: () => void };

export const IntroScreen = ({ onStart }: Props) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-space overflow-hidden">
      <ParticleBackground />
      <div className="glass-card max-w-2xl w-[92%] p-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl md:text-4xl leading-relaxed"
        >
          نيكسا ليس مجرد عميل… بل هو المستقبل.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-4 text-cyan-200"
        >
          مصنوع بأيادٍ طلاب عرب.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3, duration: 0.8 }}
          onClick={onStart}
          className="mt-10 glow-btn"
        >
          🚀 ابدأ الآن
        </motion.button>
      </div>
    </section>
  );
};
