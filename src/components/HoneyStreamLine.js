"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

export default function HoneyStreamLine() {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const glowPathRef = useRef(null);
  const [pathData, setPathData] = useState("");
  const [totalLength, setTotalLength] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [leadDotPos, setLeadDotPos] = useState({ x: 0, y: 0, visible: false });

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const animFrameRef = useRef(null);

  // Measure and build the meandering, organic honey stream down to the footer
  const updatePath = useCallback(() => {
    if (!containerRef.current) return;
    const isDesktop = window.innerWidth >= 1024;
    const isTablet = window.innerWidth >= 640 && window.innerWidth < 1024;
    const width = containerRef.current.clientWidth || window.innerWidth;
    const height = containerRef.current.clientHeight || 4500;

    // Detect exact mouth position of jar if element exists
    let startX = isDesktop ? width * 0.77 : isTablet ? width * 0.65 : width * 0.68;
    let startY = isDesktop ? 280 : 260;

    const mouthEl = document.getElementById("honey-jar-mouth");
    if (mouthEl && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const mouthRect = mouthEl.getBoundingClientRect();
      // compute relative position inside container
      const computedX = mouthRect.left - containerRect.left + mouthRect.width / 2;
      const computedY = mouthRect.top - containerRect.top + mouthRect.height / 2;
      if (computedX > 0 && computedY > 0) {
        startX = computedX;
        startY = computedY;
      }
    }

    // Organic waypoints that gracefully wind through the right margin down to the footer
    const waypoints = isDesktop
      ? [
          { x: startX, y: startY },
          { x: width * 0.76, y: startY + 180 },
          { x: width * 0.72, y: startY + 400 },
          { x: width * 0.88, y: startY + 750 },
          { x: width * 0.93, y: startY + 1150 },
          { x: width * 0.89, y: startY + 1600 },
          { x: width * 0.94, y: startY + 2100 },
          { x: width * 0.88, y: startY + 2650 },
          { x: width * 0.93, y: startY + 3250 },
          { x: width * 0.87, y: startY + 3800 },
          { x: width * 0.82, y: height - 160 },
          { x: width * 0.65, y: height - 60 },
          { x: width * 0.50, y: height - 15 }, // Pools directly into the center of the footer!
        ]
      : [
          { x: startX, y: startY },
          { x: width * 0.80, y: startY + 180 },
          { x: width * 0.90, y: startY + 450 },
          { x: width * 0.88, y: startY + 950 },
          { x: width * 0.93, y: startY + 1550 },
          { x: width * 0.89, y: startY + 2250 },
          { x: width * 0.94, y: startY + 3000 },
          { x: width * 0.87, y: startY + 3800 },
          { x: width * 0.75, y: height - 120 },
          { x: width * 0.50, y: height - 15 },
        ];

    // Build smooth cubic bezier curve
    let d = `M ${waypoints[0].x.toFixed(1)},${waypoints[0].y.toFixed(1)}`;
    for (let i = 1; i < waypoints.length; i++) {
      const prev = waypoints[i - 1];
      const curr = waypoints[i];
      const midY = (prev.y + curr.y) / 2;
      d += ` C ${prev.x.toFixed(1)},${midY.toFixed(1)} ${curr.x.toFixed(1)},${midY.toFixed(1)} ${curr.x.toFixed(1)},${curr.y.toFixed(1)}`;
    }

    setPathData(d);
  }, []);

  // Measure path length after pathData updates
  useEffect(() => {
    if (pathRef.current && pathData) {
      const len = pathRef.current.getTotalLength();
      setTotalLength(len);
    }
  }, [pathData]);

  // Update on window load & resize
  useEffect(() => {
    updatePath();
    const handleResize = () => updatePath();
    window.addEventListener("resize", handleResize, { passive: true });
    // Retry once after DOM content settles
    const timer = setTimeout(updatePath, 500);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
  }, [updatePath]);

  // Silky 60FPS Lerp Loop: video-like playback on every milli-scroll
  useEffect(() => {
    const loop = () => {
      const diff = targetProgressRef.current - currentProgressRef.current;
      if (Math.abs(diff) > 0.0002) {
        currentProgressRef.current += diff * 0.14; // smooth viscous fluid damping
        const p = currentProgressRef.current;
        setScrollProgress(p);

        // Update leading droplet position along path
        if (pathRef.current && totalLength > 0) {
          const currentDistance = totalLength * p;
          const pt = pathRef.current.getPointAtLength(currentDistance);
          setLeadDotPos({ x: pt.x, y: pt.y, visible: p > 0.015 });
        }
      }
      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [totalLength]);

  // Track window scroll with instant sub-pixel precision
  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight || 4500;
      const winHeight = window.innerHeight;
      const maxScroll = Math.max(docHeight - winHeight, 1);
      const rawProgress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
      
      // Starts as a small thread from the jar, and fully completes into the footer
      const computed = Math.min(0.02 + rawProgress * 0.98, 1);
      targetProgressRef.current = computed;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Stroke offset to unroll the line dynamically on scroll
  const strokeDashoffset = totalLength > 0 ? totalLength * (1 - scrollProgress) : 0;

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-30 overflow-visible"
      aria-hidden="true"
    >
      <svg
        className="w-full h-full overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Rich Viscous Liquid Honey Gradient */}
          <linearGradient id="honeyStreamGlobal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="8%" stopColor="#F59E0B" />
            <stop offset="35%" stopColor="#D97706" />
            <stop offset="65%" stopColor="#C69214" />
            <stop offset="85%" stopColor="#B45309" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>

          {/* Golden Specular Gloss Ribbon */}
          <linearGradient id="honeyGlossGlobal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FEF08A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.7" />
          </linearGradient>

          {/* Amber Ambient Glow Filter */}
          <filter id="honeyGlowGlobal" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {pathData && (
          <>
            {/* 1. Warm Amber Fluid Shadow / Ambient Glow */}
            <path
              d={pathData}
              fill="none"
              stroke="#D97706"
              strokeWidth="15"
              strokeOpacity="0.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={totalLength || 1000}
              strokeDashoffset={strokeDashoffset}
              filter="url(#honeyGlowGlobal)"
            />

            {/* 2. Main Viscous Golden Honey Line */}
            <path
              ref={pathRef}
              d={pathData}
              fill="none"
              stroke="url(#honeyStreamGlobal)"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={totalLength || 1000}
              strokeDashoffset={strokeDashoffset}
            />

            {/* 3. Shiny Specular Liquid Core Highlight */}
            <path
              ref={glowPathRef}
              d={pathData}
              fill="none"
              stroke="url(#honeyGlossGlobal)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={totalLength || 1000}
              strokeDashoffset={strokeDashoffset}
            />

            {/* 4. Leading Liquid Honey Droplet at the Flow Front */}
            {leadDotPos.visible && (
              <g
                transform={`translate(${leadDotPos.x}, ${leadDotPos.y})`}
                className="transition-transform duration-75"
              >
                {/* Glow ring */}
                <circle r="10" fill="#F59E0B" fillOpacity="0.35" className="animate-ping" />
                {/* Viscous honey drop with specular highlight */}
                <circle r="6.5" fill="#D97706" />
                <circle r="4.8" fill="#FBBF24" />
                <circle cx="-1.5" cy="-1.5" r="1.6" fill="#FFFFFF" fillOpacity="0.95" />
              </g>
            )}

            {/* 5. Honey Pool at Footer: Appears when the stream completes its journey to footer */}
            {scrollProgress > 0.88 && (
              <g
                className="transition-opacity duration-300"
                style={{ opacity: Math.min((scrollProgress - 0.88) * 8, 1) }}
              >
                {/* Honey pool in footer center */}
                <ellipse
                  cx={containerRef.current ? (containerRef.current.clientWidth / 2) : 600}
                  cy={containerRef.current ? (containerRef.current.clientHeight - 20) : 4480}
                  rx="38"
                  ry="9"
                  fill="url(#honeyStreamGlobal)"
                  filter="url(#honeyGlowGlobal)"
                />
                <ellipse
                  cx={containerRef.current ? (containerRef.current.clientWidth / 2) : 600}
                  cy={containerRef.current ? (containerRef.current.clientHeight - 20) : 4480}
                  rx="26"
                  ry="5"
                  fill="#FEF08A"
                  fillOpacity="0.75"
                />
              </g>
            )}
          </>
        )}
      </svg>
    </div>
  );
}
