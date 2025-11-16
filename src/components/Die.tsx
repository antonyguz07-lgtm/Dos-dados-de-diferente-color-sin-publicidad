import { cn } from "@/lib/utils";

interface DieProps {
  value: number;
  color: string;
  isRolling: boolean;
}

const Die = ({ value, color, isRolling }: DieProps) => {
  return (
    <div
      className={cn(
        "w-24 h-24 md:w-32 md:h-32 rounded-lg shadow-lg flex items-center justify-center transition-transform duration-1000",
        color,
        isRolling && "animate-roll"
      )}
    >
      <span className="text-5xl md:text-6xl font-bold text-white">
        {value}
      </span>
    </div>
  );
};

export default Die;