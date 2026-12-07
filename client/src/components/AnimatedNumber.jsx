import { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion';

export default function AnimatedNumber({ value, format = (v) => String(Math.round(v)), duration = 1.1 }) {
  const [display, setDisplay] = useState(0);
  const latest = useRef(0);

  useEffect(() => {
    const controls = animate(latest.current, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (next) => {
        latest.current = next;
        setDisplay(next);
      },
    });
    return () => controls.stop();
  }, [value, duration]);

  return <span className="tabular-nums">{format(display)}</span>;
}
