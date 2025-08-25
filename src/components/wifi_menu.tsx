import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import { WifiIcon } from "@/assets/icons";
import { Separator } from "@/components/ui/separator";

type WifiProps = {
  wifiEnabled: boolean;
  setWifiEnabled: React.Dispatch<React.SetStateAction<boolean>>;
};

const WiFiMenu: React.FC<WifiProps> = ({ wifiEnabled, setWifiEnabled }) => {
  return (
    <Popover>
      <PopoverTrigger className="h-full">
        <WifiIcon />
      </PopoverTrigger>
      <PopoverContent className="select-none flex flex-col p-3 border-0 backdrop-blur gap-1 rounded-[1rem]">
        <div className="flex justify-between px-2">
          Wi-Fi
          <Switch checked={wifiEnabled} onCheckedChange={setWifiEnabled} />
        </div>
        <Separator />
        <p className="text-sm px-2">Known Networks</p>
        <div className="flex justify-between items-center px-2 mb-1">
          <div className="flex gap-x-2 items-center">
            <div
              className={
                "rounded-full size-7 p-1 flex justify-center items-center " +
                (wifiEnabled ? "bg-blue-600" : "bg-gray-400")
              }
            >
              <WifiIcon />
            </div>
            <p className={"text-sm " + (wifiEnabled ? "font-bold" : "")}>
              Home Wi-Fi
            </p>
          </div>
          <div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="size-4"
            >
              <path
                fillRule="evenodd"
                d="M8 1a3.5 3.5 0 0 0-3.5 3.5V7A1.5 1.5 0 0 0 3 8.5v5A1.5 1.5 0 0 0 4.5 15h7a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 11.5 7V4.5A3.5 3.5 0 0 0 8 1Zm2 6V4.5a2 2 0 1 0-4 0V7h4Z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
        <div className="flex justify-between items-center px-2">
          <div className="flex gap-x-2 items-center">
            <div className="bg-gray-400 rounded-full size-7 p-1 flex justify-center items-center">
              <WifiIcon />
            </div>
            <p className="text-sm">Office Wi-Fi</p>
          </div>
          <div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="size-4"
            >
              <path
                fillRule="evenodd"
                d="M8 1a3.5 3.5 0 0 0-3.5 3.5V7A1.5 1.5 0 0 0 3 8.5v5A1.5 1.5 0 0 0 4.5 15h7a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 11.5 7V4.5A3.5 3.5 0 0 0 8 1Zm2 6V4.5a2 2 0 1 0-4 0V7h4Z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
        <Separator />
        <div className="px-2">
          <p className="text-sm">Other Networks</p>
          <div>
            <p className="text-sm text ms-3 text-gray-600 mt-2">
              No network found
            </p>
          </div>
        </div>
        <Separator />
        <p className="text-sm px-2">Wi-Fi Settings...</p>
      </PopoverContent>
    </Popover>
  );
};

export default WiFiMenu;
