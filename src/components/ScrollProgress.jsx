import React, { useEffect, useState } from 'react';

const sections = [
  { id: 'home', label: 'Overview' },
  { id: 'work', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'stack', label: 'Stack' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export default function ScrollProgress() {
  const [fallbackScale, setFallbackScale] = useState(0);
  const [supportsScrollTimeline, setSupportsScrollTimeline] = useState(true);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const supported =
      typeof CSS !== 'undefined' && CSS.supports('animation-timeline', 'scroll()');
    setSupportsScrollTimeline(supported);

    const updateScroll = () => {
      if (!supported) {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
        setFallbackScale(pct);
      }

      const offset = window.innerHeight * 0.35;
      let current = 'home';
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = sec.id;
          }
        }
      }
      setActiveId(current);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  return (
    <>
      <div
        id="scroll-progress-bar"
        className="scroll-progress-bar"
        aria-hidden="true"
        style={
          supportsScrollTimeline
            ? undefined
            : { transform: `scaleX(${fallbackScale})` }
        }
      />

      <nav className="section-rail" aria-label="Section progress">
        <ul>
          {sections.map((sec) => {
            const active = activeId === sec.id;
            return (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className={active ? 'is-active' : ''}
                  aria-current={active ? 'true' : undefined}
                >
                  <span className="rail-label">{sec.label}</span>
                  <span className="rail-dot" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
