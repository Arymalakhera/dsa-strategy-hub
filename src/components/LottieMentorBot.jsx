import React, { useEffect, useRef } from 'react';
import lottie from 'lottie-web/build/player/lottie_light';
import mentorBotData from '../assets/mentor-bot.json';

export const LottieMentorBot = ({
  size = null,
  className = '',
  showGlow = false,
  badgeText = null,
  onClick
}) => {
  const containerRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    try {
      animRef.current = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        animationData: mentorBotData,
        rendererSettings: {
          preserveAspectRatio: 'xMidYMid meet',
          clearCanvas: true
        }
      });

      const svgEl = containerRef.current.querySelector('svg');
      if (svgEl) {
        svgEl.style.background = 'transparent';
      }
    } catch (e) {
      console.warn('LottieMentorBot failed to initialize:', e);
    }

    return () => {
      if (animRef.current) {
        animRef.current.destroy();
        animRef.current = null;
      }
    };
  }, []);

  const inlineStyle = {
    background: 'transparent',
    ...(size
      ? { width: size, height: Math.round((size * 394) / 500) }
      : { aspectRatio: '500 / 394' })
  };

  return (
    <div
      onClick={onClick}
      className={`relative inline-flex items-center justify-center select-none bg-transparent ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={inlineStyle}
    >
      {/* Optional subtle ambient pulse if requested */}
      {showGlow && (
        <span
          className="absolute inset-0 rounded-full bg-emerald-400/20 dark:bg-emerald-500/25 blur-sm animate-ping pointer-events-none"
          style={{ animationDuration: '3.5s' }}
        />
      )}

      {/* Pure Lottie SVG Container */}
      <div
        ref={containerRef}
        className="w-full h-full relative z-10 flex items-center justify-center bg-transparent"
        style={{ background: 'transparent' }}
      />

      {/* Optional Badge */}
      {badgeText && (
        <span className="absolute -bottom-1 z-20 px-2 py-0.5 bg-[#FFDE59] text-black border border-black rounded-full text-[9px] font-black uppercase tracking-wider whitespace-nowrap">
          {badgeText}
        </span>
      )}
    </div>
  );
};

