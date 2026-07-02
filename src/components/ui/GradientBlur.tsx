import { cn } from "@/lib/utils";

interface GradientBlurProps {
  redClassName?: string;
  yellowClassName?: string;
  noiseSize?: number;
  className?: string;
  children?: React.ReactNode;
  showYellow?: boolean;
  noiseClassName?: string;
}

export default function GradientBlur({
  redClassName,
  yellowClassName,
  noiseSize = 200,
  className,
  children,
  showYellow,
  noiseClassName,
}: GradientBlurProps) {
  return (
    <div className={cn("relative w-full bg-background isolate", className)}>
      {showYellow && (
        <div
          className={cn(
            "absolute w-[290px] h-[153px] rounded-full bg-[#FDE598] blur-[30px] left-[150px] top-[160px] z-[-2] max-md:hidden pointer-events-none",
            yellowClassName,
          )}
        />
      )}
      <div
        className={cn(
          "absolute w-[284px] h-[153px] rounded-full bg-[#FF5555] blur-[30px] left-[150px] top-[100px] z-[-2] max-md:hidden pointer-events-none",
          redClassName,
        )}
      />
      <div
        className={cn(
          "absolute inset-0 z-[-1] opacity-70 mix-blend-overlay pointer-events-none",
          noiseClassName,
        )}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 ${noiseSize} ${noiseSize}' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundSize: `${noiseSize}px ${noiseSize}px`,
        }}
      />
      {children}
    </div>
  );
}
