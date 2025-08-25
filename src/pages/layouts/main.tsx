import { useState, useRef } from "react";
import Wallpaper from "@/assets/wallpaper.jpg";
import TopNavBar from "@/pages/layouts/top_navbar";
import BottomNavbar from "@/pages/layouts/bottom_navbar";
import About from "@/pages/about";
import Education from "@/pages/education";
import Work from "@/pages/work";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
  ContextMenuLabel,
} from "@/components/ui/context-menu";
import Finderpng from "@/assets/desktop_icons/Finder.png";
import Reminderspng from "@/assets/desktop_icons/Reminders.png";
import Keynotepng from "@/assets/desktop_icons/Keynote.png";
import Photospng from "@/assets/desktop_icons/Photos.png";
import Xcodepng from "@/assets/desktop_icons/Xcode.png";
import Messagespng from "@/assets/desktop_icons/Messages.png";
import TrashEmptypng from "@/assets/desktop_icons/TrashEmpty.png";
import Bookspng from "@/assets/desktop_icons/Books.png";

type WindowName = "about" | "education" | "work";

const Layout = () => {
  const [windows, setWindows] = useState<WindowName[]>([]);
  const [zIndices, setZIndices] = useState<Record<WindowName, number>>({
    about: 1,
    education: 1,
    work: 1,
  });
  const maxZIndex = Object.keys(zIndices).length + 1;

  const showWindow = (windowName: WindowName) => () => {
    setWindows((prevWindows) => {
      const newWindows = prevWindows.filter((win) => win !== windowName);
      return [...newWindows, windowName];
    });
    bringToFront(windowName)();
  };

  const hideWindow = (windowName: WindowName) => () => {
    setWindows((prevWindows) =>
      prevWindows.filter((win) => win !== windowName)
    );
  };

  const bringToFront = (windowName: WindowName) => () => {
    setZIndices((prevZIndices) => {
      const newZIndices = { ...prevZIndices };

      for (const index in newZIndices) {
        if (
          newZIndices[index as WindowName] > 1 &&
          newZIndices[windowName] !== maxZIndex
        ) {
          newZIndices[index as WindowName]--;
        }
      }
      newZIndices[windowName] = maxZIndex;
      return newZIndices;
    });
  };

  const nodeAbRef = useRef<HTMLDivElement | null>(null);
  const nodeEdRef = useRef<HTMLDivElement | null>(null);
  const nodeWkRef = useRef<HTMLDivElement | null>(null);

  const Icons = [
    {
      title: "About",
      iconSrc: Finderpng,
      route: "/",
      click: showWindow("about"),
    },
    {
      title: "Education",
      iconSrc: Bookspng,
      route: "/",
      click: showWindow("education"),
    },
    {
      title: "Work",
      iconSrc: Keynotepng,
      route: "/",
      click: showWindow('work')
    },
    {
      title: "Photos",
      iconSrc: Photospng,
      route: "/",
      // click: showWindow('about'),
    },
    {
      title: "Resume",
      iconSrc: Reminderspng,
      route: "/",
      // click: showWindow('about')
    },
    {
      title: "Projects",
      iconSrc: Xcodepng,
      route: "/",
      // click: showWindow('about'),
    },
    {
      title: "Comments",
      iconSrc: Messagespng,
      route: "/",
      // click: showWindow('about'),
    },
    {
      title: "Trash",
      iconSrc: TrashEmptypng,
      route: "/",
      // click: showWindow('about'),
    },
  ];

  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div
          className="w-screen h-screen max-w-screen max-h-screen items-center overflow-hidden bg-cover bg-center"
          style={{
            backgroundImage: `url('${Wallpaper}')`,
          }}
        >
          {windows.includes("about") && (
            <About
              nodeRef={nodeAbRef}
              hideWindow={hideWindow("about")}
              bringToFront={bringToFront("about")}
              zIndex={zIndices["about"]}
            />
          )}

          {windows.includes("education") && (
            <Education
              nodeRef={nodeEdRef}
              hideWindow={hideWindow("education")}
              bringToFront={bringToFront("education")}
              zIndex={zIndices["education"]}
            />
          )}

          {windows.includes("work") && (
            <Work
              nodeRef={nodeWkRef}
              hideWindow={hideWindow("work")}
              bringToFront={bringToFront("work")}
              zIndex={zIndices["work"]}
            />
          )}

          <TopNavBar />
          <BottomNavbar Icons={Icons} />
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-52">
        <ContextMenuItem inset>
          Back
          <ContextMenuShortcut>⌘[</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem inset disabled>
          Forward
          <ContextMenuShortcut>⌘]</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem inset>
          Reload
          <ContextMenuShortcut>⌘R</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger inset>More Tools</ContextMenuSubTrigger>
          <ContextMenuSubContent className="w-44">
            <ContextMenuItem>Save Page...</ContextMenuItem>
            <ContextMenuItem>Create Shortcut...</ContextMenuItem>
            <ContextMenuItem>Name Window...</ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem>Developer Tools</ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem checked>
          Show Bookmarks
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem>Show Full URLs</ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuRadioGroup value="pedro">
          <ContextMenuLabel inset>People</ContextMenuLabel>
          <ContextMenuRadioItem value="pedro">
            Pedro Duarte
          </ContextMenuRadioItem>
          <ContextMenuRadioItem value="colm">Colm Tuite</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
};

export default Layout;
