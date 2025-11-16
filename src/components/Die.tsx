import { cn } from "@/lib/utils";

interface DieProps {
  value: number;
  color: string;
  isRolling: boolean;
}

const Die = ({ value, color, isRolling }: DieProps) => {
  const Dot = () => <div className="w-4 h-4 md:w-5 md:h-5 bg-white rounded-full" />;

  const facePatterns: { [key: number]: React.ReactNode } = {
    1: <div className="flex justify-center items-center w-full h-full"><Dot /></div>,
    2: <div className="flex flex-col justify-between w-full h-full p-3 md:p-4"><div className="self-start"><Dot /></div><div className="self-end"><Dot /></div></div>,
    3: <div className="flex flex-col justify-between w-full h-full p-3 md:p-4"><div className="self-start"><Dot /></div><div className="self-center"><Dot /></div><div className="self-end"><Dot /></div></div>,
    4: <div className="flex justify-between w-full h-full p-3 md:p-4"><div className="flex flex-col justify-between"><Dot /><Dot /></div><div className="flex flex-col justify-between"><Dot /><Dot /></div></div>,
    5: <div className="flex justify-between w-full h-full p-3 md:p-4"><div className="flex flex-col justify-between"><Dot /><Dot /></div><div className="flex justify-center items-center"><Dot /></div><div className="flex flex-col justify-between"><Dot /><Dot /></div></div>,
    6: <div className="flex justify-between w-full h-full p-3 md:p-4"><div className="flex flex-col justify-between"><Dot /><Dot /><Dot /></div><div className="flex flex-col justify-between"><Dot /><Dot /><Dot /></div></div>,
  };

  const getRotationForValue = (val: number) => {
    switch (val) {
      case 1: return 'rotateX(0deg) rotateY(0deg)';
      case 2: return 'rotateX(-90deg)';
      case 3: return 'rotateY(90deg)';
      case 4: return 'rotateY(-90deg)';
      case 5: return 'rotateX(90deg)';
      case 6: return 'rotateY(180deg)';
      default: return '';
    }
  };

  const faceTransforms = {
    1: 'rotateY(0deg) translateZ(4rem)',
    6: 'rotateY(180deg) translateZ(4rem)',
    3: 'rotateY(90deg) translateZ(4rem)',
    4: 'rotateY(-90deg) translateZ(4rem)',
    5: 'rotateX(90deg) translateZ(4rem)',
    2: 'rotateX(-90deg) translateZ(4rem)',
  };

  return (
    <div className="w-32 h-32 [perspective:1000px]">
      <div
        className={cn(
          "relative w-full h-full transition-transform duration-1000 [transform-style:preserve-3d]",
          isRolling && "animate-roll"
        )}
        style={{ transform: isRolling ? '' : getRotationForValue(value) }}
      >
        {Object.entries(faceTransforms).map(([faceValue, transform]) => (
          <div
            key={faceValue}
            className={cn(
              "absolute w-32 h-32 rounded-lg shadow-lg",
              color
            )}
            style={{ transform }}
          >
            {facePatterns[parseInt(faceValue, 10)]}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Die;