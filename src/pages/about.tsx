import RnDWindow from "@/components/window";
import type { windowProps } from "@/types/main";
import { CircleUserRound, ThumbsUp } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import Self from "@/assets/self.png";
import { Separator } from "@/components/ui/separator";
import Facebookpng from "@/assets/desktop_icons/Facebook.png";
import Instagrampng from "@/assets/desktop_icons/Instagram.png";
import LinkedInpng from "@/assets/desktop_icons/LinkedIn.png";
import Githubpng from "@/assets/desktop_icons/GitHub.png";

const nav = [
  { name: "Basics", icon: CircleUserRound },
  { name: "Socials", icon: ThumbsUp },
];

const Content = () => (
  <>
    <Card>
      <CardContent>
        <div className="flex w-full items-center mb-3">
          <div className="flex-1">
            <CardTitle className="text-xl mb-1">Sithira Perera</CardTitle>
            <CardDescription>
              B.Sc (Hons.) Eng | M.Sc IA (reading)
            </CardDescription>
          </div>
          <div>
            <img src={Self} alt="" className="size-30" />
          </div>
        </div>
        <Separator />
      </CardContent>
      <CardFooter className="block text-base italic">
        <p className="mb-2">
          A dedicated, detail-oriented, reliable, and self-motivated engineering
          graduate, seeking a dynamic and challenging environment with the
          potential for personal and career growth by achieving challenging
          objectives efficiently.
        </p>
        <p>
          As a mechatronics engineering graduate, I have the opportunity to
          significantly impact the world by applying my skills and knowledge to
          solve complex problems that involve the integration of mechanical,
          electrical, and computer systems. My training and expertise enable me
          to design and develop innovative technologies that can improve the
          efficiency, safety, and reliability of a wide range of systems and
          processes. Whether I choose to work in the manufacturing industry, the
          transportation sector, or the healthcare field, I can make a
          meaningful contribution to society by using my expertise to create
          solutions that make a positive difference in people's lives. I am
          excited to continue learning and improving my skills as I embark on my
          career in mechatronics engineering.
        </p>
      </CardFooter>
    </Card>
    <Card>
      <CardContent className="flex gap-5">
        <a
          target="_blank"
          className="flex flex-col justify-center text-center text-sm font-bold hover:opacity-90"
          href="https://www.linkedin.com/in/sithira-perera/"
        >
          <img src={LinkedInpng} alt="" className="size-15" />
          LinkedIn
        </a>
        <a
          target="_blank"
          className="flex flex-col justify-center text-center text-sm font-bold hover:opacity-90"
          href="https://github.com/Sithira97"
        >
          <img src={Githubpng} alt="" className="size-15" />
          GitHub
        </a>
        <a
          target="_blank"
          className="flex flex-col justify-center text-center text-sm font-bold hover:opacity-90"
          href="https://web.facebook.com/sithira.i.p/"
        >
          <img src={Facebookpng} alt="" className="size-15" />
          Facebook
        </a>
        <a
          target="_blank"
          className="flex flex-col justify-center text-center text-sm font-bold hover:opacity-90"
          href="https://www.instagram.com/sithira__/"
        >
          <img src={Instagrampng} alt="" className="size-15" />
          Instagram
        </a>
      </CardContent>
    </Card>
  </>
);

const About = ({ nodeRef, hideWindow, bringToFront, zIndex }: windowProps) => {
  return (
    <RnDWindow
      nodeRef={nodeRef}
      hideWindow={hideWindow}
      bringToFront={bringToFront}
      zIndex={zIndex}
      sidebarData={nav}
      title="About Me"
      content={<Content />}
    />
  );
};

export default About;
