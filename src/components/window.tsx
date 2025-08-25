import { Rnd } from "react-rnd";
import {
  useMemo,
  type RefObject,
  type ForwardRefExoticComponent,
  type ReactNode,
} from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { ChevronsUpDown, Minus, X, type LucideProps } from "lucide-react";

interface WindowProps {
  nodeRef: RefObject<HTMLDivElement | null>;
  hideWindow: () => void;
  bringToFront: () => void;
  zIndex: number;
  sidebarData: {
    name: string;
    icon?: ForwardRefExoticComponent<
      Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
    > | null;
  }[];
  title: ReactNode;
  content: ReactNode;
}

const RnDWindow = ({
  nodeRef,
  hideWindow,
  bringToFront,
  zIndex,
  sidebarData,
  title,
  content,
}: WindowProps) => {
  const defaultPosition = useMemo(
    () => ({
      x: (window.innerWidth - window.innerWidth * 0.5) / 2,
      y: (window.innerHeight - window.innerHeight * 0.8) / 2,
      width: window.innerWidth * 0.5,
      height: window.innerHeight * 0.6,
    }),
    []
  );

  return (
    <Rnd
      bounds="parent"
      dragHandleClassName="handle"
      nodeRef={nodeRef}
      default={defaultPosition}
      style={{ zIndex }}
      className="overflow-hidden rounded-lg text-black shadow-xl/10"
      onClick={bringToFront}
      onDragStart={bringToFront}
      enableResizing={{
        bottomRight: true,
      }}
      minWidth="500px"
      minHeight="300px"
    >
      <SidebarProvider className="items-start select-none min-h-full h-full">
        <Sidebar
          collapsible="none"
          className="bg-trasparent max-w-[250px] min-w-[250px] bg-gray-200/80 backdrop-blur flex-1"
        >
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <div className="handle h-12 mb-4 pt-3 pl-3 gap-1.5 flex">
                  <div
                    onClick={hideWindow}
                    className="group size-3.5 bg-red-400 rounded-full border-red-500 border hover:border-red-800"
                  >
                    <X className="hidden group-hover:block size-3 p-0.25 text-red-900" />
                  </div>
                  <div
                    // onClick={hideWindow}
                    className="group size-3.5 bg-yellow-400 rounded-full border border-yellow-500 hover:border-yellow-600"
                  >
                    <Minus className="hidden group-hover:block size-3 p-0.25 text-yellow-700" />
                  </div>
                  <div
                    // onClick={hideWindow}
                    className="group size-3.5 bg-green-500 rounded-full border-green-600 border hover:border-green-800"
                  >
                    <ChevronsUpDown className="hidden group-hover:block size-3 p-0.25 text-green-700 rotate-45" />
                  </div>
                </div>
                <SidebarMenu className="scrollbar-thin flex-1 overflow-y-auto">
                  {sidebarData.map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <SidebarMenuButton
                        asChild
                        isActive={item.name === "Messages & media"}
                      >
                        <p>
                          {item.icon && <item.icon />}
                          <span>{item.name}</span>
                        </p>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <div className="flex flex-1 h-full flex-col bg-gray-50 ease-linear">
          <header className="handle text-black justify-center flex h-12 mb-4 items-center w-full">
            <b>{title}</b>
          </header>
          <div className="scrollbar-thin flex flex-1 flex-col gap-4 overflow-y-auto p-4 pt-0">
            {content}
          </div>
        </div>
      </SidebarProvider>
    </Rnd>
  );
};

export default RnDWindow;
