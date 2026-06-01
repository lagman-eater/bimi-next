import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  className?: string;
  children?: React.ReactNode;
}

export const LoadingSkeleton = ({
  className,
  children,
}: LoadingSkeletonProps) => {
  return (
    <div
      className={cn("animate-pulse bg-gray-200 rounded-md", className)}
      role="status"
      aria-label="Loading..."
    >
      {children}
    </div>
  );
};

export const CarouselSkeleton = () => (
  <div className="relative lg:min-h-[300px]">
    <LoadingSkeleton className="w-full h-[300px] lg:h-[500px]" />
    <div className="hidden lg:flex absolute bottom-[-50px] left-0 w-full justify-center z-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4 max-w-[900px] mx-auto">
        {Array.from({ length: 4 }).map((_, i) => (
          <LoadingSkeleton key={i} className="w-full h-[100px]" />
        ))}
      </div>
    </div>
  </div>
);

export const VideoSkeleton = () => (
  <LoadingSkeleton className="w-full lg:w-[50%] h-[390px] mt-12 lg:mt-0" />
);

export const TextSkeleton = ({ lines = 3 }: { lines?: number }) => (
  <div className="space-y-3">
    {Array.from({ length: lines }).map((_, i) => (
      <LoadingSkeleton
        key={i}
        className={cn("h-4", i === lines - 1 ? "w-3/4" : "w-full")}
      />
    ))}
  </div>
);
