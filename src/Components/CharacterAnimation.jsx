import React, { useEffect, useRef } from "react";

export default function CharacterAnimation() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const updateSize = () => {
      const parent = canvas.parentElement;
      canvas.width = parent ? parent.clientWidth : window.innerWidth;
      canvas.height = parent ? parent.clientHeight : window.innerHeight;
    };
    updateSize();

    const frameCount = 78;
    const images = [];
    const imageSeq = { frame: 0 };

    const getFrameSrc = (i) => {
      const num = String(i + 1).padStart(4, "0");
      try {
        return new URL(
          `../assets/CYBERFICTION-SOURCE-CODE/male${num}.png`,
          import.meta.url
        ).href;
      } catch {
        return `/CYBERFICTION-SOURCE-CODE/male${num}.png`;
      }
    };

    const scaleImage = (img) => {
      if (!img) return;
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      const centerShiftX = (canvas.width - img.width * ratio) / 2;
      const centerShiftY = (canvas.height - img.height * ratio) / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(
        img,
        0,
        0,
        img.width,
        img.height,
        centerShiftX,
        centerShiftY,
        img.width * ratio,
        img.height * ratio
      );
    };

    const render = () => {
      let img = images[imageSeq.frame];
      if (!img || img._failed || !img.complete || img.naturalWidth === 0) {
        const idx = Math.max(0, imageSeq.frame);
        for (let d = 1; d <= 10; d++) {
          const prev = images[idx - d];
          const next = images[idx + d];
          if (prev && !prev._failed && prev.complete && prev.naturalWidth) {
            img = prev;
            break;
          }
          if (next && !next._failed && next.complete && next.naturalWidth) {
            img = next;
            break;
          }
        }
      }
      if (!img || img._failed || !img.complete || img.naturalWidth === 0) return;
      scaleImage(img);
    };

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = getFrameSrc(i);
      img.onload = () => {
        img._failed = false;
        if (i === imageSeq.frame) render();
      };
      img.onerror = () => {
        img._failed = true;
      };
      images.push(img);
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let frameInterval = null;
    if (!prefersReducedMotion) {
      let currentFrame = 0;
      frameInterval = setInterval(() => {
        if (currentFrame < frameCount) {
          imageSeq.frame = currentFrame;
          render();
          currentFrame++;
        } else {
          clearInterval(frameInterval);
        }
      }, 50);
    } else {
      imageSeq.frame = 0;
    }

    const handleResize = () => {
      updateSize();
      render();
    };

    window.addEventListener("resize", handleResize);
    let resizeObserver = null;
    if (typeof ResizeObserver !== "undefined" && canvas.parentElement) {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(canvas.parentElement);
    }

    return () => {
      if (frameInterval) clearInterval(frameInterval);
      window.removeEventListener("resize", handleResize);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full object-cover [filter:contrast(1.12)_saturate(0.8)_drop-shadow(0_16px_42px_rgba(0,0,0,0.75))]"
      />
    </div>
  );
}
