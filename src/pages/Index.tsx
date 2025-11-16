import { useState } from "react";
import { MadeWithDyad } from "@/components/made-with-dyad";
import Die from "@/components/Die";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [die1, setDie1] = useState(1);
  const [die2, setDie2] = useState(6);
  const [isRolling, setIsRolling] = useState(false);

  const rollDice = () => {
    setIsRolling(true);
    const newDie1 = Math.floor(Math.random() * 6) + 1;
    const newDie2 = Math.floor(Math.random() * 6) + 1;

    setTimeout(() => {
      setDie1(newDie1);
      setDie2(newDie2);
      setIsRolling(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
      <div className="flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-8 text-gray-800 dark:text-gray-200">Tira los Dados</h1>
        <div className="flex space-x-4 md:space-x-8 mb-8">
          <Die value={die1} color="bg-red-500" isRolling={isRolling} />
          <Die value={die2} color="bg-blue-500" isRolling={isRolling} />
        </div>
        <Button onClick={rollDice} disabled={isRolling} size="lg">
          {isRolling ? "Tirando..." : "Tirar Dados"}
        </Button>
      </div>
      <div className="absolute bottom-4">
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default Index;