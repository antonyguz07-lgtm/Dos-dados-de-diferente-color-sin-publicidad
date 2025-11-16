import { cn } from "@/lib/utils";

interface DieProps {
  value: number;
  color: string;
  isRolling: boolean;
}

const Die = ({ value, color, isRolling }: DieProps) => {
  const Dot = () => <div className="w-4 h-4 md:w-5 md:h-5 bg-white rounded-full" />;

  const facePatterns: { [key: number]: React.ReactNode } = {
    1: (
      <div className="flex justify-center items-center w-full h-full">
        <Dot />
      </div>
    ),
    2: (
      <div className="flex flex-col justify-between w-full h-full p-3 md:p-4">
        <div className="flex justify-end"><Dot /></div>
        <div className="flex justify-start"><Dot /></div>
      </div>
    ),
    3: (
      <div className="flex flex-col justify-between w-full h-full p-3 md:p-4">
        <div className="flex justify-end"><Dot /></div>
        <div className="flex justify-center"><Dot /></div>
        <div className="flex justify-start"><Dot /></div>
      </div>
    ),
    4: (
      <div className="flex justify-between w-full h-full p-3 md:p-4">
        <div className="flex flex-col justify-between">
          <Dot />
          <Dot />
        </div>
        <div className="flex flex-col justify-between">
          <Dot />
          <Dot />
        </div>
      </div>
    ),
    5: (
      <div className="flex justify-between w-full h-full p-3 md:p-4">
        <div className="flex flex-col justify-between">
          <Dot />
          <Dot />
        </div>
        <div className="flex flex-col justify-center">
          <Dot />
        </div>
        <div className="flex flex-col justify-between">
          <Dot />
          <Dot />
        </div>
      </div>
    ),
    6: (
      <div className="flex justify-between w-full h-full p-3 md:p-4">
        <div className="flex flex-col justify-between">
          <Dot />
          <Dot />
          <Dot />
        </div>
        <div className="flex flex-col justify-between">
          <Dot />
          <Dot />
          <Dot />
        </div>
      </div>
    ),
  };

  return (
    <div
      className={cn(
        "w-24 h-24 md:w-32 md:h-32 rounded-lg shadow-lg flex items-center justify-center transition-transform duration-1000",
        color,
        isRolling && "animate-roll"
      )}
    >
      {facePatterns[value]}
    </div>
  );
};

export default Die;