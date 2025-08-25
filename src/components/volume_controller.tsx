import React, { useRef } from "react";
import { Slider } from "@/components/ui/slider";

type VolumeProps = {
  defaultVolume: number;
  volume: number;
  setVolume: React.Dispatch<React.SetStateAction<number>>;
};

const VolumeController = ({ defaultVolume, volume, setVolume }: VolumeProps) => {
  const sliderRef = useRef<HTMLInputElement>(null);

  return (
    <div className="py-2 px-4">
      <b className="mr-2  text-gray-700 text-sm">Sound</b>
      <div className="flex items-center space-x-4">
        <Slider
          value={[volume]}
          min={0}
          max={1}
          step={0.01}
          onValueChange={(val) => setVolume(val[0])}
          ref={sliderRef}
        />
        <div  onClick={() => setVolume(defaultVolume)}
        className="mt-1 size-5 aspect-square rounded-full justify-center items-center text-center bg-gray-400/50  "></div>
      </div>
    </div>
  );
};

export default VolumeController;
