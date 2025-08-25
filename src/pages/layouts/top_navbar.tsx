import { useState, useEffect, useRef } from "react";
import { SearchIcon } from "@/assets/icons";
import AppLogo from "@/assets/Logo_W.png";
import ControlMenu from "@/components/control_menu";
import WiFiMenu from "@/components/wifi_menu";
import BatteryMenu from "@/components/battery_menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const timeOptions: Intl.DateTimeFormatOptions = {
  weekday: "short",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  hour12: true,
};

function formatDateTime(date: Date) {
  return new Intl.DateTimeFormat("en-US", timeOptions)
    .format(date)
    .replaceAll(",", " ");
}

const TopNavBar = () => {
  const [CurrentDateTime, setCurrentDateTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setCurrentDateTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [blEnabled, setBLEnabled] = useState(false);
  const [adEnabled, setADEnabled] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const defaultVolume = 0.8;
  const [volume, setVolume] = useState(defaultVolume);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const handleAudioEnded = () => {
      setIsPlaying(false);
    };

    const audioElement = audioRef.current;
    if (!audioElement) return;
    if (audioElement) {
      audioElement.addEventListener("ended", handleAudioEnded);

      return () => {
        audioElement.removeEventListener("ended", handleAudioEnded);
      };
    }
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  return (
    <div className="hidden md:flex justify-between text-white absolute top-0 md:h-8 h-0 z-10 bg-slate-100/20 w-screen text-sm">
      <audio ref={audioRef} src={"/Song.mp3"} />
      <div className="flex h-full mx-3 gap-2">
        <Popover>
          <PopoverTrigger className="flex h-full items-center">
            <img src={AppLogo} className="size-5" alt="logo" />
            <p className="font-medium">Sithira Perera</p>
          </PopoverTrigger>
          <PopoverContent></PopoverContent>
        </Popover>
      </div>
      <div className="flex h-full mx-3 items-center gap-2 font-medium">
        <BatteryMenu />

        <WiFiMenu wifiEnabled={wifiEnabled} setWifiEnabled={setWifiEnabled} />

        <SearchIcon />

        <ControlMenu
          {...{
            wifiEnabled,
            setWifiEnabled,
            blEnabled,
            setBLEnabled,
            adEnabled,
            setADEnabled,
            audioRef,
            volume,
            setVolume,
            isPlaying,
            setIsPlaying,
            defaultVolume,
          }}
        />

        <p className="ml-3">{formatDateTime(CurrentDateTime)}</p>
      </div>
    </div>
  );
};

export default TopNavBar;
