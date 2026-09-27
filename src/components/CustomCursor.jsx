import React, { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on fine pointer devices (desktop/mouse)
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const onMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target;
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.project-item') ||
        target.closest('.skill-card') ||
        target.closest('.store-card') ||
        target.closest('.clickable')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible]);

  // Smooth trailing ring animation
  useEffect(() => {
    let animId;
    const follow = () => {
      setTrailingPos((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.18,
        y: prev.y + (pos.y - prev.y) * 0.18,
      }));
      animId = requestAnimationFrame(follow);
    };
    animId = requestAnimationFrame(follow);
    return () => cancelAnimationFrame(animId);
  }, [pos]);

  if (!isVisible) return null;

  return (
    <>
      {/* Center cyber dot */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: '#00f3ff',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)`,
          boxShadow: '0 0 10px #00f3ff, 0 0 20px #00f3ff',
          transition: 'width 0.15s, height 0.15s, opacity 0.15s',
          opacity: isVisible ? 1 : 0,
        }}
      />
      {/* Trailing laser reticle */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isHovered ? '48px' : '26px',
          height: isHovered ? '48px' : '26px',
          borderRadius: '50%',
          border: isHovered
            ? '1.5px solid #bc13fe'
            : '1px solid rgba(0, 243, 255, 0.6)',
          backgroundColor: isHovered
            ? 'rgba(188, 19, 254, 0.08)'
            : 'rgba(0, 243, 255, 0.03)',
          pointerEvents: 'none',
          zIndex: 99998,
          transform: `translate3d(${trailingPos.x - (isHovered ? 24 : 13)}px, ${
            trailingPos.y - (isHovered ? 24 : 13)
          }px, 0)`,
          transition:
            'width 0.2s cubic-bezier(0.16, 1, 0.3, 1), height 0.2s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s, background-color 0.2s',
          boxShadow: isHovered
            ? '0 0 18px rgba(188, 19, 254, 0.4)'
            : '0 0 10px rgba(0, 243, 255, 0.2)',
        }}
      />
    </>
  );
};

export default CustomCursor;
