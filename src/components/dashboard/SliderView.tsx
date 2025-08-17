"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

interface SlideItem {
  name: string;
  tag: string;
  img: string;
}

interface SliderProps {
  items: SlideItem[];
}

export function SliderView({ items }: SliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  if (items.length === 0) return null;

  return (
    <div className=" group relative sm:h-[17.9rem] h-[15rem] rounded-xl overflow-hidden bg-linear-180  from-[41.18%] from-[rgba(0,0,0,0.05)] to-[100.3%] to-[rgba(0,0,0,0.6)] ">
      {/* Render current item */}

      <figure className="w-full h-full relative">
        <Image
          alt={items[currentSlide].name}
          src={items[currentSlide].img}
          width={700}
          height={700}
          className="w-full h-full brightness-75 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute left-4 bottom-8 flex flex-col gap-y-0">
          <figcaption className="text-white text-sm font-medium">
            {items[currentSlide].tag}
          </figcaption>
          <span className="text-white leading-[100%] text-lg font-semibold">
            {items[currentSlide].name}
          </span>
        </div>
      </figure>

      {/* Indicator buttons */}
      <div className="absolute bottom-2 flex items-center gap-x-2 left-1/2 -translate-x-1/2">
        {items.map((_, i) => {
          const current = currentSlide === i;
          const activeStyle = "ring-inset ring-[#E5E5E5] ring-1 bg-white";

          return (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={cn(
                "size-[0.6rem] hover:scale-110 transition-transform   rounded-full",
                current ? activeStyle : "bg-white/40 backdrop-blur-xs"
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
