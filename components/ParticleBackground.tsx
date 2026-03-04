import { useMemo } from "react";

export const ParticleBackground = () => {
  const particles = useMemo(() => Array.from({ length: 26 }), []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((_, idx) => (
        <span
          key={idx}
          className="absolute block rounded-full bg-cyan-300/20 animate-float"
          style={{
            width: `${4 + (idx % 6) * 2}px`,
            height: `${4 + (idx % 6) * 2}px`,
            left: `${(idx * 13) % 100}%`,
            top: `${(idx * 17) % 100}%`,
            animationDelay: `${idx * 0.2}s`
          }}
        />
      ))}
    </div>
  );
};
