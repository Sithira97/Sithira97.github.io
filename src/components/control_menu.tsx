import {
  WifiIcon,
  BluetoothIcon,
  AirdropIcon,
  ControlsIcon,
} from "@/assets/icons";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import AudioPlayer from "@/components/audio_player";
import VolumeController from "@/components/volume_controller";
import BrightnessController from "@/components/brightness_controller";
import { Toggle } from "@/components/ui/toggle";

type ContolProps = {
  wifiEnabled: boolean;
  setWifiEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  blEnabled: boolean;
  setBLEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  adEnabled: boolean;
  setADEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  volume: number;
  defaultVolume: number;
  setVolume: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
  audioRef: React.RefObject<HTMLAudioElement | null>;
};

const ControlMenu: React.FC<ContolProps> = ({
  wifiEnabled,
  setWifiEnabled,
  blEnabled,
  setBLEnabled,
  adEnabled,
  setADEnabled,
  audioRef,
  isPlaying,
  setIsPlaying,
  volume,
  setVolume,
  defaultVolume,
}) => {
  return (
    <Popover>
      <PopoverTrigger className="h-full">
        <ControlsIcon />
      </PopoverTrigger>

      <PopoverContent className="select-none p-3 w-full border-0 backdrop-blur grid grid-cols-2 grid-rows-16 gap-3 rounded-[1rem] bg-slate-100/20">
        <div className="bg-slate-100/50 rounded-[0.75rem] row-span-6 p-3">
          <div key={1} className="flex gap-3 items-center">
            <Toggle
              pressed={wifiEnabled}
              onPressedChange={setWifiEnabled}
              className="rounded-full bg-gray-400 data-[state=on]:bg-blue-500"
            >
              <WifiIcon className="size-5" />
            </Toggle>
            <div>
              <p className="font-semibold text-sm leading-[0.5rem] text-black">Wi-Fi</p>
              <span className="text-[0.65rem] leading-[0.5rem] tracking-wide text-gray-600">
                {wifiEnabled ? "Home" : "Off"}
              </span>
            </div>
          </div>
          <div key={2} className="flex gap-3 items-center mt-2">
            <Toggle
              pressed={blEnabled}
              onPressedChange={setBLEnabled}
              className="rounded-full bg-gray-400 data-[state=on]:bg-blue-500"
            >
              <BluetoothIcon />
            </Toggle>
            <div>
              <p className="font-semibold text-sm leading-[0.5rem] text-black">
                Bluetooth
              </p>
              <span className="text-[0.65rem] leading-[0.5rem] text-gray-600">
                {blEnabled ? "On" : "Off"}
              </span>
            </div>
          </div>
          <div key={3} className="flex gap-3 items-center mt-2">
            <Toggle
              pressed={adEnabled}
              onPressedChange={setADEnabled}
              className="rounded-full bg-gray-400 data-[state=on]:bg-blue-500"
            >
              <AirdropIcon />
            </Toggle>
            <div>
              <p className="font-semibold text-sm leading-[0.5rem] text-black">
                AirDrop
              </p>
              <span className="text-[0.65rem] leading-[0.5rem] text-gray-600">
                {adEnabled ? "Contact Only" : "Off"}
              </span>
            </div>
          </div>
        </div>
        <div className="bg-white/50 rounded-[0.75rem] row-span-3 w-36"></div>
        <div className="bg-white/50 rounded-[0.75rem] row-span-3"></div>
        <div className="bg-white/50 rounded-[0.75rem] col-span-2 row-span-3">
          <BrightnessController />
        </div>
        <div className="bg-white/50 rounded-[0.75rem] col-span-2 row-span-3">
          <VolumeController {...{ volume, setVolume, defaultVolume }} />
        </div>
        <div className="bg-white/50 rounded-[0.75rem] col-span-2 row-span-4 flex items-center justify-between px-4">
          <AudioPlayer {...{ audioRef, isPlaying, setIsPlaying }} />
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default ControlMenu;
