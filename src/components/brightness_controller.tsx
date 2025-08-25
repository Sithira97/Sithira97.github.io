import { useState, useRef } from "react";
import { Slider } from "@/components/ui/slider";

const BrightnessController = () => {
  const controllerRef = useRef<HTMLInputElement>(null);
  const defaultBrightness = 0.51 / 0.7
  const [brightness, setBrightness] = useState(defaultBrightness);

  const handleBrightnessChange = (value: number) => {
    setBrightness(value);
    document.body.style.filter = "brightness(" + (value * 0.7 + 0.5) + ")";
  };

  return (
    <div className="py-2 px-4">
      <b className="mr-2  text-gray-700 text-sm">Display</b>
      <div className="flex items-center space-x-4">
        <Slider
          min={0}
          max={1}
          step={0.01}
          value={[brightness]}
          onValueChange={(val) => handleBrightnessChange(val[0])}
          ref={controllerRef}
        />
        <div onClick={() => handleBrightnessChange(defaultBrightness)}
         className="mt-1 size-5 aspect-square rounded-full justify-center items-center text-center bg-gray-400/50 "></div>
      </div>
    </div>
  );
};

export default BrightnessController;
