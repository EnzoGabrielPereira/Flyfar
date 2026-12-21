import { useEffect, useRef, useState } from 'react';

/**
 * Animated counter that counts up to the target value, and again whenever it changes.
 * Inspired by react-bits CountUp component.
 */
export function CountUp({ target, duration = 1200, prefix = '', suffix = '', className = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const current = useRef(0);

  useEffect(() => {
    let started = false;
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          const from = current.current;
          const start = performance.now();
          const end = typeof target === 'number' ? target : parseFloat(target) || 0;

          const animate = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            current.current = Math.floor(from + eased * (end - from));
            setCount(current.current);
            if (progress < 1) frame = requestAnimationFrame(animate);
          };

          frame = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}{count.toLocaleString('pt-BR')}{suffix}
    </span>
  );
}

export default CountUp;
