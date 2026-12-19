"use client";

import type { PointerEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

export interface UseSlidingThumbOptions {
  axis?: "inline" | "block";
  itemCount: number;
  selectedIndex: number;
  roundEnds?: boolean;
  pressScale?: number;
  enabled?: boolean;
}

export function useSlidingThumb<
  TTrack extends HTMLElement = HTMLElement,
  TThumb extends HTMLElement = HTMLElement,
>({
  axis = "inline",
  itemCount,
  selectedIndex,
  roundEnds = true,
  pressScale = 1.12,
  enabled = false,
}: UseSlidingThumbOptions) {
  const trackRef = useRef<TTrack>(null);
  const thumbRef = useRef<TThumb>(null);
  const itemsRef = useRef<Array<HTMLElement | null>>([]);
  const [pressed, setPressed] = useState(false);

  const registerItem = useCallback(
    (index: number) => (node: HTMLElement | null) => {
      itemsRef.current[index] = node;
    },
    [],
  );

  const updateThumb = useCallback(() => {
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!enabled || !track || !thumb) return;

    const target = itemsRef.current[selectedIndex];
    if (!target) {
      thumb.style.opacity = "0";
      return;
    }

    const trackRect = track.getBoundingClientRect();
    const itemRect = target.getBoundingClientRect();
    const x = itemRect.left - trackRect.left - track.clientLeft;
    const y = itemRect.top - trackRect.top - track.clientTop;

    thumb.style.opacity = "1";
    thumb.style.width = `${itemRect.width}px`;
    thumb.style.height = `${itemRect.height}px`;
    thumb.style.borderRadius = roundEnds ? "9999px" : "10px";
    thumb.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${pressed ? pressScale : 1})`;
  }, [enabled, pressed, pressScale, roundEnds, selectedIndex]);

  useEffect(() => {
    if (!enabled) return;
    updateThumb();

    if (typeof ResizeObserver === "undefined" || !trackRef.current) return;
    const observer = new ResizeObserver(updateThumb);
    observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, [axis, enabled, itemCount, updateThumb]);

  const onPointerDown = useCallback(
    (_event: PointerEvent<TTrack>) => {
      if (!enabled) return;
      setPressed(true);
      const release = () => setPressed(false);
      window.addEventListener("pointerup", release, { once: true });
      window.addEventListener("pointercancel", release, { once: true });
    },
    [enabled],
  );

  return { trackRef, thumbRef, registerItem, onPointerDown };
}
