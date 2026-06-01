"use client";

import { useRef, useCallback } from "react";
import { useVideo } from "@/hooks/useVideo";
// Using regular img tag for compatibility
import { LoadingSkeleton } from "./LoadingSkeleton";

interface VideoPlayerProps {
  videoId: string;
  thumbnailSrc: string;
  thumbnailAlt: string;
  className?: string;
  autoplay?: boolean;
}

export const VideoPlayer = ({
  videoId,
  thumbnailSrc,
  thumbnailAlt,
  className = "",
  autoplay = true,
}: VideoPlayerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { loadVideo, isLoaded, isLoading, error } = useVideo({
    videoId,
    autoplay,
  });

  const handleVideoClick = useCallback(() => {
    if (containerRef.current && !isLoaded && !isLoading) {
      loadVideo(containerRef.current);
    }
  }, [loadVideo, isLoaded, isLoading]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleVideoClick();
      }
    },
    [handleVideoClick]
  );

  if (error) {
    return (
      <div
        className={`${className} flex items-center justify-center bg-gray-100 text-gray-600`}
      >
        <p>Failed to load video. Please try again.</p>
      </div>
    );
  }

  if (isLoading) {
    return <LoadingSkeleton className={className} />;
  }

  return (
    <div
      ref={containerRef}
      className={`${className} relative overflow-hidden rounded-[10px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
      onClick={handleVideoClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label="Play video"
    >
      {!isLoaded && (
        <div className="absolute w-full h-full top-0 left-0 flex items-center justify-center overflow-hidden rounded-[10px]">
          <img
            src={thumbnailSrc}
            alt={thumbnailAlt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-20 transition-opacity duration-200 hover:bg-opacity-30" />
          <svg
            className="absolute w-[66px] h-[66px] transition-transform duration-200 ease-in-out hover:scale-110 focus:scale-110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 66 66"
            aria-hidden="true"
          >
            <circle cx="33" cy="33" r="33" fill="#2857FE" />
            <path
              d="M45.5 30.402c2 1.155 2 4.041 0 5.196L29 45.124c-2 1.155-4.5-.288-4.5-2.598V23.474c0-2.31 2.5-3.753 4.5-2.598l16.5 9.526Z"
              fill="#fff"
            />
          </svg>
        </div>
      )}
    </div>
  );
};
