import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { BatteryIcon } from "@/assets/icons";
import { Separator } from "@/components/ui/separator";

const BatteryMenu = () => {
  return (
    <Popover>
      <PopoverTrigger className="h-full">
        <BatteryIcon />
      </PopoverTrigger>
      <PopoverContent className="select-none flex flex-col p-3 border-0 backdrop-blur gap-y-1 rounded-[1rem]">
        <div className="px-2">
          <b>Battery</b>
          <p className="text-xs text-gray-600">Power Source: Battery</p>
        </div>
        <Separator />
        <p className="text-sm px-2">Using Significant Energy</p>
        <Separator />
        <p className="text-sm px-2">Battery Preferences...</p>
      </PopoverContent>
    </Popover>
  );
};

export default BatteryMenu;
