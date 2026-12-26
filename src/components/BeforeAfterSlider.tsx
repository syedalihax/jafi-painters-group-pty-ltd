'use client';

import {useRef, useState} from 'react';
import Image from 'next/image';
import {ArrowLeftRight} from 'lucide-react';
import {ProjectItem} from '../data/businessInfo';

interface BeforeAfterSliderProps {
  project: ProjectItem;
}

export default function BeforeAfterSlider({
  project,
}: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const element = containerRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    if (rect.width <= 0) return;
    const position = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(5, Math.min(95, Math.round(position))));
  };

  return (
    <div>
      <div
        ref={containerRef}
        onPointerDown={(event) => {
          setDragging(true);
          updateFromClientX(event.clientX);
        }}
        onPointerMove={(event) => {
          if (dragging) updateFromClientX(event.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        onPointerLeave={() => setDragging(false)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            setSliderPos((position) => Math.max(5, position - 5));
          }
          if (event.key === 'ArrowRight') {
            event.preventDefault();
            setSliderPos((position) => Math.min(95, position + 5));
          }
        }}
        role="slider"
        tabIndex={0}
        aria-valuemin={5}
        aria-valuemax={95}
        aria-valuenow={sliderPos}
        aria-label={`Before and after images for ${project.title}`}
        className="relative w-full aspect-[16/10] overflow-hidden bg-[#0D1016] select-none touch-none cursor-ew-resize focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E69F00]"
      >
        <Image
          src={project.afterImage}
          alt={project.afterAlt}
          fill
          sizes="(min-width: 1280px) 50vw, 100vw"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{clipPath: `inset(0 ${100 - sliderPos}% 0 0)`}}
        >
          <Image
            src={project.beforeImage}
            alt={project.beforeAlt}
            fill
            sizes="(min-width: 1280px) 50vw, 100vw"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        <div
          className="absolute inset-y-0 w-0.5 bg-[#E69F00]"
          style={{left: `${sliderPos}%`}}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#E69F00] text-[#141820] flex items-center justify-center shadow-md border-2 border-[#141820]">
            <ArrowLeftRight className="w-4 h-4" />
          </div>
        </div>

        <div className="absolute bottom-3 left-3 px-2.5 py-1 text-xs font-semibold bg-black/80 text-white rounded">
          Before
        </div>
        <div className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-semibold bg-[#E69F00] text-[#141820] rounded">
          After
        </div>
      </div>
    </div>
  );
}
