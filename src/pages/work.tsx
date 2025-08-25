import RnDWindow from "@/components/window";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { windowProps } from "@/types/main";
import { BriefcaseBusiness, Cog, Handshake } from "lucide-react";

const nav = [
  { name: "Internships", icon: Cog },
  { name: "Jobs", icon: BriefcaseBusiness },
  { name: "Businesses", icon: Handshake },
];

const Content = () => (
  <>
    <p>Internships</p>
    <Card>
      <CardHeader>
        <CardTitle>NST Automation Works</CardTitle>
        <CardDescription>Engineering Trainee</CardDescription>
        <CardAction className="text-sm">2021 - 2022</CardAction>
        <Separator />
      </CardHeader>
      <CardContent>
        <p className="italic">
          A 6-month industrial training offered by the university through NAITA to get exposure to an industrial environment to gain comprehensive knowledge of workplaces; work processes and develop desirable attitudes towards work.
        </p>
      </CardContent>
    </Card>
     <Card>
      <CardHeader>
        <CardTitle>Ceylon Biscuit Limited</CardTitle>
        <CardDescription>Engineering Trainee</CardDescription>
        <CardAction className="text-sm">2022</CardAction>
        <Separator />
      </CardHeader>
      <CardContent>
        <p className="italic">
          A 6-month internship offered by CBL to get the best engineering practices and work in a large-scale cooperate environment.
        </p>
      </CardContent>
    </Card>
    <p>Jobs</p>
    <Card>
      <CardHeader>
        <CardTitle>Theekshana R&D</CardTitle>
        <CardDescription>Junior Software Engineer</CardDescription>
        <CardAction className="text-sm">2023 - 2024</CardAction>
        <Separator />
      </CardHeader>
      <CardContent>
       
      </CardContent>
    </Card>
     <Card>
      <CardHeader>
        <CardTitle>Sarasavi Export (Pvt) Ltd</CardTitle>
        <CardDescription>Executive Design Engineer</CardDescription>
        <CardAction className="text-sm">2024 - 2025</CardAction>
        <Separator />
      </CardHeader>
      <CardContent>
       
      </CardContent>
    </Card>
    <p>Businesses</p>
    <Card>
      <CardHeader>
        <CardTitle>AiMek</CardTitle>
        <CardDescription>Proprietor</CardDescription>
        <CardAction className="text-sm">2025</CardAction>
        <Separator />
      </CardHeader>
      <CardContent>
        <p className="italic">
         Started my own business.
        </p>
      </CardContent>
    </Card>
  </>
);
const Work = ({ nodeRef, hideWindow, bringToFront, zIndex }: windowProps) => {
  return (
    <RnDWindow
      nodeRef={nodeRef}
      hideWindow={hideWindow}
      bringToFront={bringToFront}
      zIndex={zIndex}
      sidebarData={nav}
      title="My Work"
      content={<Content />}
    />
  );
};

export default Work;
