"use client";

import React, { useState, useEffect, useRef } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

const CustomCursor = () => {
  const isMobile = useIsMobile();
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorOutlineRef = useRef<HTMLDivElement>(null);
  const [isPointer, setIsPointer] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const previousMousePosition = useRef({ x: 0, y: 0 });
  const requestRef = useRef<number>();

  useEffect(() => {
    if (isMobile) return;

    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const target = e.target as HTMLElement;

      const newIsPointer =
        window.getComputedStyle(target).getPropertyValue("cursor") ===
        "pointer";
      if (newIsPointer !== isPointer) {
        setIsPointer(newIsPointer);
      }
      setIsHovering(newIsPointer);

      if (cursorDotRef.current && cursorOutlineRef.current) {
        cursorDotRef.current.style.left = `${clientX}px`;
        cursorDotRef.current.style.top = `${clientY}px`;
        previousMousePosition.current = { x: clientX, y: clientY };
      }
    };

    const animateDotOutline = () => {
      let currentX = parseFloat(cursorOutlineRef.current?.style.left || "0");
      let currentY = parseFloat(cursorOutlineRef.current?.style.top || "0");

      if (isNaN(currentX)) currentX = previousMousePosition.current.x;
      if (isNaN(currentY)) currentY = previousMousePosition.current.y;

      const targetX = previousMousePosition.current.x;
      const targetY = previousMousePosition.current.y;
      
      const newX = currentX + (targetX - currentX) * 0.2;
      const newY = currentY + (targetY - currentY) * 0.2;

      if (cursorOutlineRef.current) {
        cursorOutlineRef.current.style.left = `${newX}px`;
        cursorOutlineRef.current.style.top = `${newY}px`;
      }
      
      requestRef.current = requestAnimationFrame(animateDotOutline);
    };

    document.addEventListener("mousemove", onMouseMove);
    animateDotOutline();

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [isMobile, isPointer]);

  if (isMobile) {
    return null;
  }

  return (
    <>
      <div
        ref={cursorDotRef}
        className={`pointer-events-none fixed z-[9999] h-2 w-2 rounded-full bg-primary transition-transform duration-200 ease-out`}
        style={{
          transform: `translate(-50%, -50%) scale(${isHovering ? 4 : 1})`,
        }}
      />
      <div
        ref={cursorOutlineRef}
        className="pointer-events-none fixed z-[9999] h-8 w-8 rounded-full border-2 border-primary transition-transform duration-200 ease-out"
        style={{
          transform: `translate(-50%, -50%) scale(${isHovering ? 1.5 : 1})`,
          opacity: isHovering ? 0.2 : 1,
        }}
      />
    </>
  );
};

export default CustomCursor;
